const fs = require("fs");
const path = require("path");

function fileExists(file) {
  return fs.existsSync(file);
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function listImageFiles(dir, webPrefix) {
  if (!fileExists(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(png|jpg|jpeg|svg|webp)$/i.test(entry.name))
    .map((entry) => ({
      name: path.parse(entry.name).name,
      file: `${webPrefix}/${entry.name}`.replace(/\\/g, "/"),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function toUniqueSorted(items) {
  return [...new Set(items.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

function normalizeLabels(labels) {
  if (!Array.isArray(labels)) {
    return [];
  }

  return [...new Set(labels.map((label) => String(label || "").trim()).filter(Boolean))];
}

function readKeeper(root) {
  const keeperFile = path.join(root, "keeper.json");
  return fileExists(keeperFile) ? readJson(keeperFile) : {};
}

function buildKeeperContacts(root) {
  const keeperPayload = readKeeper(root);
  const keeperEntries = keeperPayload.keeper || [];
  const contacts = [];

  for (const item of keeperEntries) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    for (const [name, value] of Object.entries(item)) {
      const email = Array.isArray(value) ? String(value[0] || "") : String(value);
      const homepage = Array.isArray(value) ? String(value[1] || "") : "";
      contacts.push({ name: String(name), email, homepage });
    }
  }

  return contacts;
}

function buildContributeData(root) {
  const keeperPayload = readKeeper(root);
  const contactOrder = keeperPayload.data_collection || [];
  const keeperEntries = keeperPayload.keeper || [];
  const contactByName = {};

  for (const item of keeperEntries) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    for (const [name, value] of Object.entries(item)) {
      const email = Array.isArray(value) ? String(value[0] || "") : String(value);
      const homepage = Array.isArray(value) ? String(value[1] || "") : "";
      contactByName[String(name)] = { name: String(name), email, homepage };
    }
  }

  const contacts = contactOrder
    .filter((name) => contactByName[name])
    .map((name) => contactByName[name]);

  return {
    paper: {
      label: "FTP-1 paper",
      url: "https://ftp1-policy.github.io/paper.pdf",
    },
    tutorial: {
      label: "FTP-1 data processing tutorial",
      url: "https://github.com/michaelyuancb/ftp1-policy/blob/main/data_processing/README.md",
    },
    exampleArchive: {
      label: "contribution_example.zip",
      url: "contribution_example.zip",
    },
    uploadExampleUrl: "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset",
    uploadPlatforms: [
      { label: "Hugging Face", url: "https://huggingface.co/" },
      { label: "ModelScope", url: "https://www.modelscope.cn/" },
    ],
    submissionItems: [
      {
        name: "metadata.json",
        description:
          "defines the dataset metadata, sensor inventory, and the key fields needed to interpret the uploaded data correctly",
      },
      {
        name: "video.mp4",
        description: "is a short preview video used to display the dataset on the current OXT page",
      },
      {
        name: "{sensorName}.png",
        description:
          "is one representative image for each sensor used in the dataset, named with the sensor identifier",
      },
    ],
    contacts,
  };
}

function buildMarqueeRows(items, rowCount = 4, durationStart = 28, durationStep = 4) {
  if (!items.length) {
    return [];
  }

  const shuffled = shuffle(items);
  const actualRowCount = Math.min(rowCount, shuffled.length);
  const buckets = Array.from({ length: actualRowCount }, () => []);

  shuffled.forEach((item, index) => {
    buckets[index % actualRowCount].push(item);
  });

  return buckets
    .filter((bucket) => bucket.length)
    .map((bucket, rowIndex) => ({
      items: bucket,
      direction: rowIndex % 2 === 0 ? "left" : "right",
      duration: durationStart + rowIndex * durationStep,
    }));
}

function shuffle(items) {
  const clone = [...items];
  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }
  return clone;
}

function inferSensorKinds(meta) {
  const kinds = [];
  if (meta.sensor_image?.length) kinds.push("image");
  if (meta.sensor_array?.length) kinds.push("array");
  if (meta.sensor_state?.length) kinds.push("state");
  return kinds;
}

function buildReference(reference = {}) {
  return [
    { label: "Paper", value: reference.paper || "" },
    { label: "Website", value: reference.website || "" },
    { label: "Authors", value: reference.authors || "" },
  ].filter((item) => item.value);
}

function buildDataset(sourcesDir, sensorsDir, dirName) {
  const metaFile = path.join(sourcesDir, dirName, "metadata.json");
  const videoFile = path.join(sourcesDir, dirName, "video.mp4");
  const meta = readJson(metaFile);
  const sensorNames = [
    ...(meta.sensor_image || []),
    ...(meta.sensor_array || []),
    ...(meta.sensor_state || []),
  ];

  const sensorDetails = [
    ...(meta.sensor_image || []).map((name) => ({ name, kind: "image" })),
    ...(meta.sensor_array || []).map((name) => ({ name, kind: "array" })),
    ...(meta.sensor_state || []).map((name) => ({ name, kind: "state" })),
  ].map((sensor) => ({
    ...sensor,
    image: fileExists(path.join(sensorsDir, `${sensor.name}.png`))
      ? `sources/00_sensors/${sensor.name}.png`
      : null,
  }));

  return {
    id: dirName,
    name: meta.name || dirName,
    directory: dirName,
    version: meta.version || "",
    description: meta.description || "",
    type: meta.type || "unknown",
    urls: Array.isArray(meta.url) ? meta.url : [],
    video: fileExists(videoFile) ? `sources/${dirName}/video.mp4` : null,
    task: Number(meta.task || 0),
    trajectory: Number(meta.trajectory || 0),
    frame: Number(meta.frame || 0),
    contact: Array.isArray(meta.contact) ? meta.contact : [],
    labels: normalizeLabels(meta.label),
    reference: buildReference(meta.reference),
    codeTrigger: meta.code_trigger || "",
    sensors: {
      image: meta.sensor_image || [],
      array: meta.sensor_array || [],
      state: meta.sensor_state || [],
    },
    sensorKinds: inferSensorKinds(meta),
    sensorNames: toUniqueSorted(sensorNames),
    sensorDetails,
    metadataOrder: [
      { label: "Name", value: meta.name || dirName },
      { label: "Data Type", value: meta.type || "" },
      { label: "Sensor Image", value: (meta.sensor_image || []).join(", ") },
      { label: "Sensor Array", value: (meta.sensor_array || []).join(", ") },
      { label: "Sensor State", value: (meta.sensor_state || []).join(", ") },
      { label: "Task", value: String(meta.task || 0) },
      { label: "Trajectory", value: String(meta.trajectory || 0) },
      { label: "Frame", value: String(meta.frame || 0) },
      { label: "Contact", value: (meta.contact || []).join(", ") },
    ].filter((item) => item.value),
  };
}

function buildStatistics(datasets) {
  const allSensors = toUniqueSorted(datasets.flatMap((dataset) => dataset.sensorNames));
  const allDatasetNames = datasets.map((item) => item.name).sort((a, b) => a.localeCompare(b));
  const dataTypeCounts = { gripper: 0, dexhand: 0, human: 0 };
  const sensorKindCounts = { image: 0, array: 0, state: 0 };

  for (const dataset of datasets) {
    dataTypeCounts[dataset.type] = (dataTypeCounts[dataset.type] || 0) + 1;
    for (const kind of dataset.sensorKinds) {
      sensorKindCounts[kind] = (sensorKindCounts[kind] || 0) + 1;
    }
  }

  return {
    datasetCount: datasets.length,
    uniqueSensorCount: allSensors.length,
    totalTaskCount: datasets.reduce((sum, item) => sum + item.task, 0),
    totalTrajectoryCount: datasets.reduce((sum, item) => sum + item.trajectory, 0),
    totalFrameCount: datasets.reduce((sum, item) => sum + item.frame, 0),
    allSensors,
    allDatasetNames,
    sensorCollectionRows: buildMarqueeRows(allSensors, 4, 16, 2),
    datasetCollectionRows: buildMarqueeRows(allDatasetNames, 4, 20, 2),
    dataTypeCounts,
    sensorKindCounts,
  };
}

function buildSiteData(root) {
  const sourcesDir = path.join(root, "sources");
  const sensorsDir = path.join(sourcesDir, "00_sensors");
  const institutionsDir = path.join(sourcesDir, "00_institutions");

  const datasetDirs = fs
    .readdirSync(sourcesDir, { withFileTypes: true })
    .filter(
      (entry) =>
        entry.isDirectory() &&
        !["00_sensors", "00_institutions"].includes(entry.name) &&
        fileExists(path.join(sourcesDir, entry.name, "metadata.json"))
    )
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  const typeBias = { human: 0.0, dexhand: 0.18, gripper: 0.62 };
  const datasets = datasetDirs
    .map((dirName) => buildDataset(sourcesDir, sensorsDir, dirName))
    .sort(
      (a, b) =>
        typeBias[a.type] + Math.random() - (typeBias[b.type] + Math.random())
    );
  const sensors = shuffle(listImageFiles(sensorsDir, "sources/00_sensors"));
  const institutions = shuffle(listImageFiles(institutionsDir, "sources/00_institutions"));

  return {
    generatedAt: new Date().toISOString(),
    overview: {
      title: "Open-X-Tactile",
      slogan: "Advancing generalist tactile policy through a unified open data ecosystem.",
      description:
        "Open-X-Tactile (OXT) is a community-scale tactile dataset initiative for cross-sensor, cross-platform robot learning. It brings together tactile datasets from different institutions and sensing setups under a shared standard, making it easier to explore existing sources and contribute new data to a growing open ecosystem.",
    },
    statistics: buildStatistics(datasets),
    datasets,
    sensors,
    institutions,
    keeperContacts: buildKeeperContacts(root),
    contribute: buildContributeData(root),
  };
}

module.exports = {
  buildSiteData,
};
