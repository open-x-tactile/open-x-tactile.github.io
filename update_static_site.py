from __future__ import annotations

import json
import random
from pathlib import Path
from urllib.parse import quote


ROOT = Path(__file__).resolve().parent
SOURCES_DIR = ROOT / "sources"
SENSORS_DIR = SOURCES_DIR / "00_sensors"
INSTITUTIONS_DIR = SOURCES_DIR / "00_institutions"
OUTPUT_JSON = ROOT / "site-data.json"
OUTPUT_JS = ROOT / "site-data.js"
KEEPER_JSON = ROOT / "keeper.json"
STATISTICS_OVERRIDES_JSON = ROOT / "statistics_overrides.json"


def list_image_files(directory: Path, web_prefix: str) -> list[dict]:
    if not directory.exists():
      return []

    files = [
        {
            "name": file.stem,
            "file": f"{web_prefix}/{quote(file.name)}",
        }
        for file in directory.iterdir()
        if file.is_file() and file.suffix.lower() in {".png", ".jpg", ".jpeg", ".svg", ".webp"}
    ]
    files.sort(key=lambda item: item["name"].lower())
    random.shuffle(files)
    return files


def unique_sorted(items: list[str]) -> list[str]:
    return sorted({item for item in items if item}, key=lambda value: value.lower())


def normalize_labels(labels: list[str] | None) -> list[str]:
    if not isinstance(labels, list):
        return []
    return [label for label in unique_sorted([str(label).strip() for label in labels]) if label]


def build_marquee_rows(
    items: list[str],
    row_count: int = 4,
    duration_start: int = 28,
    duration_step: int = 4,
) -> list[dict]:
    if not items:
        return []

    shuffled = items[:]
    random.shuffle(shuffled)
    actual_row_count = min(row_count, len(shuffled))
    buckets: list[list[str]] = [[] for _ in range(actual_row_count)]

    for index, item in enumerate(shuffled):
        buckets[index % actual_row_count].append(item)

    rows: list[dict] = []
    for row_index, bucket in enumerate(buckets):
        if not bucket:
            continue
        rows.append(
            {
                "items": bucket,
                "direction": "left" if row_index % 2 == 0 else "right",
                "duration": duration_start + row_index * duration_step,
            }
        )

    return rows


def build_image_marquee_rows(
    items: list[dict],
    row_count: int = 3,
    duration_start: int = 16,
    duration_step: int = 1,
    min_items_per_row: int = 4,
) -> list[dict]:
    if not items:
        return []

    shuffled = [dict(item) for item in items]
    random.shuffle(shuffled)
    actual_row_count = min(row_count, len(shuffled))
    buckets: list[list[dict]] = [[] for _ in range(actual_row_count)]

    for index, item in enumerate(shuffled):
        buckets[index % actual_row_count].append(item)

    rows: list[dict] = []
    for row_index, bucket in enumerate(buckets):
        if not bucket:
            continue
        filled_bucket = bucket[:]
        while len(filled_bucket) < min_items_per_row:
            filled_bucket.append(dict(bucket[len(filled_bucket) % len(bucket)]))
        rows.append(
            {
                "items": filled_bucket,
                "direction": "left" if row_index % 2 == 0 else "right",
                "duration": duration_start + row_index * duration_step,
            }
        )

    return rows


def determine_institution_row_count(count: int) -> int:
    if count <= 4:
        return 1
    if count <= 8:
        return 2
    return 3


def infer_sensor_kinds(meta: dict) -> list[str]:
    kinds: list[str] = []
    if meta.get("sensor_image"):
        kinds.append("image")
    if meta.get("sensor_array"):
        kinds.append("array")
    if meta.get("sensor_state"):
        kinds.append("state")
    return kinds


def build_reference(reference: dict | None) -> list[dict]:
    reference = reference or {}
    rows = [
        {"label": "Paper", "value": reference.get("paper", "")},
        {"label": "Website", "value": reference.get("website", "")},
        {"label": "Authors", "value": reference.get("authors", "")},
    ]
    return [row for row in rows if row["value"]]


def build_dataset(dataset_dir: Path) -> dict:
    meta = json.loads((dataset_dir / "metadata.json").read_text(encoding="utf-8"))

    sensor_image = meta.get("sensor_image", [])
    sensor_array = meta.get("sensor_array", [])
    sensor_state = meta.get("sensor_state", [])
    sensor_names = unique_sorted(sensor_image + sensor_array + sensor_state)

    sensor_details = (
        [{"name": name, "kind": "image"} for name in sensor_image]
        + [{"name": name, "kind": "array"} for name in sensor_array]
        + [{"name": name, "kind": "state"} for name in sensor_state]
    )

    for sensor in sensor_details:
        sensor_png = SENSORS_DIR / f"{sensor['name']}.png"
        sensor["image"] = f"sources/00_sensors/{sensor_png.name}" if sensor_png.exists() else None

    video_path = dataset_dir / "video.mp4"

    metadata_order = [
        {"label": "Name", "value": meta.get("name", dataset_dir.name)},
        {"label": "Data Type", "value": meta.get("type", "")},
        {"label": "Sensor Image", "value": ", ".join(sensor_image)},
        {"label": "Sensor Array", "value": ", ".join(sensor_array)},
        {"label": "Sensor State", "value": ", ".join(sensor_state)},
        {"label": "Task", "value": str(meta.get("task", 0))},
        {"label": "Trajectory", "value": str(meta.get("trajectory", 0))},
        {"label": "Frame", "value": str(meta.get("frame", 0))},
        {"label": "Contact", "value": ", ".join(meta.get("contact", []))},
    ]

    return {
        "id": dataset_dir.name,
        "name": meta.get("name", dataset_dir.name),
        "directory": dataset_dir.name,
        "version": meta.get("version", ""),
        "description": meta.get("description", ""),
        "type": meta.get("type", "unknown"),
        "urls": meta.get("url", []) if isinstance(meta.get("url", []), list) else [],
        "video": f"sources/{dataset_dir.name}/video.mp4" if video_path.exists() else None,
        "task": int(meta.get("task", 0)),
        "trajectory": int(meta.get("trajectory", 0)),
        "frame": int(meta.get("frame", 0)),
        "contact": meta.get("contact", []) if isinstance(meta.get("contact", []), list) else [],
        "labels": normalize_labels(meta.get("label")),
        "reference": build_reference(meta.get("reference")),
        "codeTrigger": meta.get("code_trigger", ""),
        "sensors": {
            "image": sensor_image,
            "array": sensor_array,
            "state": sensor_state,
        },
        "sensorKinds": infer_sensor_kinds(meta),
        "sensorNames": sensor_names,
        "sensorDetails": sensor_details,
        "metadataOrder": [row for row in metadata_order if row["value"]],
    }


def build_statistics(datasets: list[dict]) -> dict:
    all_sensors = unique_sorted([sensor for dataset in datasets for sensor in dataset["sensorNames"]])
    all_dataset_names = sorted([dataset["name"] for dataset in datasets], key=lambda value: value.lower())
    data_type_counts = {"gripper": 0, "dexhand": 0, "human": 0}
    sensor_kind_counts = {"image": 0, "array": 0, "state": 0}

    for dataset in datasets:
        data_type_counts[dataset["type"]] = data_type_counts.get(dataset["type"], 0) + 1
        for kind in dataset["sensorKinds"]:
            sensor_kind_counts[kind] = sensor_kind_counts.get(kind, 0) + 1

    overrides = (
        json.loads(STATISTICS_OVERRIDES_JSON.read_text(encoding="utf-8"))
        if STATISTICS_OVERRIDES_JSON.exists()
        else {}
    )
    task_counts = overrides.get("taskCounts", {})

    return {
        "datasetCount": len(datasets),
        "uniqueSensorCount": overrides.get("uniqueSensorCount", len(all_sensors)),
        "totalTaskCount": sum(task_counts.get(dataset["id"], dataset["task"]) for dataset in datasets),
        "totalTrajectoryCount": sum(dataset["trajectory"] for dataset in datasets),
        "totalFrameCount": sum(dataset["frame"] for dataset in datasets),
        "allSensors": all_sensors,
        "allDatasetNames": all_dataset_names,
        "sensorCollectionRows": build_marquee_rows(all_sensors, row_count=4, duration_start=16, duration_step=2),
        "datasetCollectionRows": build_marquee_rows(all_dataset_names, row_count=4, duration_start=20, duration_step=2),
        "dataTypeCounts": data_type_counts,
        "sensorKindCounts": sensor_kind_counts,
    }


def build_contribute_data() -> dict:
    keeper_payload = json.loads(KEEPER_JSON.read_text(encoding="utf-8")) if KEEPER_JSON.exists() else {}
    contact_order = keeper_payload.get("data_collection", [])
    keeper_entries = keeper_payload.get("keeper", [])

    contact_by_name: dict[str, dict] = {}
    for item in keeper_entries:
        if isinstance(item, dict):
            for name, value in item.items():
                email = ""
                homepage = ""
                if isinstance(value, list):
                    email = str(value[0]) if len(value) > 0 else ""
                    homepage = str(value[1]) if len(value) > 1 else ""
                else:
                    email = str(value)
                contact_by_name[str(name)] = {
                    "name": str(name),
                    "email": email,
                    "homepage": homepage,
                }

    contacts = [
        contact_by_name[name]
        for name in contact_order
        if name in contact_by_name
    ]

    return {
        "paper": {
            "label": "FTP-1 paper",
            "url": "https://ftp1-policy.github.io/paper.pdf",
        },
        "tutorial": {
            "label": "FTP-1 data processing tutorial",
            "url": "https://github.com/michaelyuancb/ftp1-policy/blob/main/data_processing/README.md",
        },
        "exampleArchive": {
            "label": "contribution_example.zip",
            "url": "contribution_example.zip",
        },
        "uploadExampleUrl": "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset",
        "uploadPlatforms": [
            {"label": "Hugging Face", "url": "https://huggingface.co/"},
            {"label": "ModelScope", "url": "https://www.modelscope.cn/"},
        ],
        "submissionItems": [
            {
                "name": "metadata.json",
                "description": "defines the dataset metadata, sensor inventory, and the key fields needed to interpret the uploaded data correctly",
            },
            {
                "name": "video.mp4",
                "description": "is a short preview video used to display the dataset on the current OXT page",
            },
            {
                "name": "{sensorName}.png",
                "description": "is one representative image for each sensor used in the dataset, named with the sensor identifier",
            },
        ],
        "contacts": contacts,
    }


def build_keeper_contacts() -> list[dict]:
    keeper_payload = json.loads(KEEPER_JSON.read_text(encoding="utf-8")) if KEEPER_JSON.exists() else {}
    keeper_entries = keeper_payload.get("keeper", [])
    contacts: list[dict] = []

    for item in keeper_entries:
        if not isinstance(item, dict):
            continue
        for name, value in item.items():
            email = ""
            homepage = ""
            if isinstance(value, list):
                email = str(value[0]) if len(value) > 0 else ""
                homepage = str(value[1]) if len(value) > 1 else ""
            else:
                email = str(value)
            contacts.append({"name": str(name), "email": email, "homepage": homepage})

    return contacts


def build_site_data() -> dict:
    dataset_dirs = sorted(
        [
            item
            for item in SOURCES_DIR.iterdir()
            if item.is_dir()
            and item.name not in {"00_sensors", "00_institutions"}
            and (item / "metadata.json").exists()
        ],
        key=lambda item: item.name.lower(),
    )

    datasets = [build_dataset(dataset_dir) for dataset_dir in dataset_dirs]
    type_bias = {"human": 0.0, "dexhand": 0.18, "gripper": 0.62}
    datasets.sort(key=lambda dataset: type_bias.get(dataset["type"], 0.5) + random.random())
    institutions = list_image_files(INSTITUTIONS_DIR, "sources/00_institutions")

    institution_row_count = determine_institution_row_count(len(institutions))

    return {
        "generatedAt": __import__("datetime").datetime.utcnow().isoformat() + "Z",
        "overview": {
            "title": "Open-X-Tactile",
            "slogan": "Advancing generalist tactile policy through a unified open data ecosystem.",
            "description": "Open-X-Tactile (OXT) is a community-scale tactile dataset initiative for cross-sensor, cross-platform robot learning. It brings together tactile datasets from different institutions and sensing setups under a shared standard, making it easier to explore existing sources and contribute new data to a growing open ecosystem.",
        },
        "statistics": build_statistics(datasets),
        "datasets": datasets,
        "sensors": list_image_files(SENSORS_DIR, "sources/00_sensors"),
        "institutions": institutions,
        "institutionRows": build_image_marquee_rows(
            institutions,
            row_count=institution_row_count,
            duration_start=16,
            duration_step=1,
            min_items_per_row=4,
        ),
        "keeperContacts": build_keeper_contacts(),
        "contribute": build_contribute_data(),
    }


def main() -> None:
    payload = build_site_data()
    OUTPUT_JSON.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    OUTPUT_JS.write_text("window.__SITE_DATA__ = " + json.dumps(payload, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")
    print(f"Generated {OUTPUT_JSON.name} and {OUTPUT_JS.name}")


if __name__ == "__main__":
    main()
