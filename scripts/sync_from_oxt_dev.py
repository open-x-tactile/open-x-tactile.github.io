"""Rebuild sources/ from an OXT_Dev checkout.

Copies each dataset's metadata.json and video.mp4 into sources/<dataset>/,
sensor images into sources/00_sensors/ and the curated institution logos
(OXT_Dev/authors/institution_logos.json) into sources/00_institutions/.
PNG files are kept at or below 50 KB and MP4 files at or below 500 KB.
"""

from __future__ import annotations

import argparse
import io
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCES_DIR = ROOT / "sources"
SENSORS_DIR = SOURCES_DIR / "00_sensors"
INSTITUTIONS_DIR = SOURCES_DIR / "00_institutions"

MAX_PNG_BYTES = 50 * 1024
MAX_MP4_BYTES = 500 * 1024

# FTP1_ViTaMIn_OXT is an FTP-1 re-export of ViTaMIn_OXT.
EXCLUDED_DATASETS = {"FTP1_ViTaMIn_OXT"}


def save_png(source: Path, target: Path) -> None:
    if source.stat().st_size <= MAX_PNG_BYTES:
        shutil.copyfile(source, target)
        return

    image = Image.open(source)
    image = image.convert("RGBA") if image.mode not in {"RGB", "RGBA"} else image
    width, height = image.size
    scale = 1.0
    while True:
        scale *= 0.8
        size = (max(1, round(width * scale)), max(1, round(height * scale)))
        buffer = io.BytesIO()
        image.resize(size, Image.LANCZOS).save(buffer, format="PNG", optimize=True)
        if buffer.tell() <= MAX_PNG_BYTES or min(size) <= 64:
            target.write_bytes(buffer.getvalue())
            return


def save_mp4(source: Path, target: Path) -> None:
    if source.stat().st_size <= MAX_MP4_BYTES:
        shutil.copyfile(source, target)
        return

    duration = float(
        subprocess.run(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(source)],
            check=True,
            capture_output=True,
            text=True,
        ).stdout
    )
    bitrate_kbps = int(MAX_MP4_BYTES * 8 * 0.9 / duration / 1000)
    with tempfile.TemporaryDirectory() as tmp:
        for height in (480, 360, 240):
            output = Path(tmp) / "video.mp4"
            subprocess.run(
                [
                    "ffmpeg", "-y", "-v", "error", "-i", str(source),
                    "-vf", f"scale=-2:'min({height},ih)'",
                    "-c:v", "libx264", "-b:v", f"{bitrate_kbps}k", "-maxrate", f"{bitrate_kbps}k",
                    "-bufsize", f"{bitrate_kbps * 2}k", "-an", "-movflags", "+faststart",
                    str(output),
                ],
                check=True,
            )
            if output.stat().st_size <= MAX_MP4_BYTES:
                break
        shutil.copyfile(output, target)


def sync_datasets(metadata_dir: Path) -> list[dict]:
    datasets = []
    for dataset_dir in sorted(metadata_dir.iterdir(), key=lambda item: item.name.lower()):
        if dataset_dir.name in EXCLUDED_DATASETS or not (dataset_dir / "metadata.json").exists():
            continue
        target = SOURCES_DIR / dataset_dir.name
        target.mkdir(parents=True)
        shutil.copyfile(dataset_dir / "metadata.json", target / "metadata.json")
        if (dataset_dir / "video.mp4").exists():
            save_mp4(dataset_dir / "video.mp4", target / "video.mp4")
        datasets.append({"dir": dataset_dir, "meta": json.loads((dataset_dir / "metadata.json").read_text(encoding="utf-8"))})
    return datasets


def sync_sensors(datasets: list[dict]) -> list[str]:
    SENSORS_DIR.mkdir(parents=True)
    names = {
        name
        for dataset in datasets
        for key in ("sensor_image", "sensor_array", "sensor_state")
        for name in dataset["meta"].get(key, [])
    }
    images: dict[str, Path] = {}
    for dataset in datasets:
        for png in sorted(dataset["dir"].glob("sensor_*.png")):
            images.setdefault(png.stem.removeprefix("sensor_").lower(), png)

    missing = []
    for name in sorted(names, key=str.lower):
        source = images.get(name.lower())
        if source is None:
            missing.append(name)
            continue
        save_png(source, SENSORS_DIR / f"{name}.png")
    return missing


def sync_institutions(authors_dir: Path) -> int:
    INSTITUTIONS_DIR.mkdir(parents=True)
    logos = json.loads((authors_dir / "institution_logos.json").read_text(encoding="utf-8"))
    for logo in logos:
        save_png(authors_dir / logo["file"], INSTITUTIONS_DIR / f"{logo['label']}.png")
    return len(logos)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("oxt_dev", type=Path, help="path to an OXT_Dev checkout")
    args = parser.parse_args()

    if SOURCES_DIR.exists():
        shutil.rmtree(SOURCES_DIR)
    SOURCES_DIR.mkdir()

    datasets = sync_datasets(args.oxt_dev / "metadata")
    missing_sensors = sync_sensors(datasets)
    logo_count = sync_institutions(args.oxt_dev / "authors")

    print(f"{len(datasets)} datasets, {logo_count} institution logos")
    if missing_sensors:
        print("sensors without an image:", ", ".join(missing_sensors))


if __name__ == "__main__":
    main()
