# Open-X-Tactile Site

Static website for OXT. GitHub Pages friendly.

## Main Files

- `index.html`, `styles.css`, `script.js`: site UI
- `sources/`: dataset sources and static assets
- `update_static_site.py`: rebuild static site data
- `keeper.json`: keeper order and contact emails
- `statistics_overrides.json`: corrections applied to the headline statistics
- `scripts/sync_from_oxt_dev.py`: rebuild `sources/` from an OXT_Dev checkout
- `site-data.json`, `site-data.js`: generated static data, do not edit by hand

## `sources/`

- `sources/<dataset_name>/metadata.json`
- `sources/<dataset_name>/video.mp4`
- `sources/00_sensors/`: sensor images
- `sources/00_institutions/`: institution logos

## Maintain

1. Add or update files in `sources/`, or regenerate the whole tree from OXT_Dev
   with `python scripts/sync_from_oxt_dev.py /path/to/OXT_Dev` (requires Pillow,
   `ffmpeg` and `ffprobe`). This replaces `sources/` and skips
   `FTP1_ViTaMIn_OXT`, a re-export of `ViTaMIn_OXT`.
2. Edit `keeper.json` if keeper names, order, or emails change.
3. Run `python update_static_site.py`.
4. If needed, preview locally with `npm start` or click `index.html`.

## Statistics overrides

`statistics_overrides.json` keeps the headline numbers consistent with the OXT
paper:

- `uniqueSensorCount`: raw metadata lists aliases and simulated sensors as
  separate names. 55 counts normalized, real hardware sensor types.
- `taskCounts`: datasets that report one task per recording are counted as
  their number of distinct tasks in the total. Per-dataset pages still show the
  contributor-reported values.
