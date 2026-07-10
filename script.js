const PAGE_SIZE = 12;
const STATS_COLORS = ["#22364d", "#536c88", "#8da3bb", "#d4deea", "#c39d7a"];
const STAT_KEYS = ["overview", "sensors", "datasets", "charts"];
const STATS_POSITIONS = ["left", "center-left", "center-right", "right"];
const FILTER_LABELS = [
  { key: "umi", label: "umi", mode: "include" },
  { key: "ego", label: "ego", mode: "include" },
  { key: "with-supp", label: "exclude-supp", mode: "exclude" },
];

const state = {
  data: null,
  currentPage: 1,
  statsSpatialOrder: ["datasets", "overview", "sensors", "charts"],
  filters: {
    datasetName: "",
    dataType: "",
    sensorKind: "",
    sensorName: "",
    labels: [],
  },
};

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function chunk(items, size) {
  const pages = [];
  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }
  return pages;
}

function sampleDeterministic(items, count) {
  if (items.length <= count) return items;
  const result = [];
  const step = items.length / count;
  for (let index = 0; index < count; index += 1) {
    result.push(items[Math.floor(index * step)]);
  }
  return [...new Set(result)];
}

function sampleRandom(items, count) {
  const clone = [...items];
  for (let index = clone.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [clone[index], clone[swapIndex]] = [clone[swapIndex], clone[index]];
  }
  return clone.slice(0, count).sort((a, b) => a.localeCompare(b));
}

function createMarqueeRow(row, rowClass) {
  const shell = document.createElement("div");
  shell.className = `stats-marquee-row ${rowClass}`;
  shell.style.setProperty("--marquee-duration", `${row.duration}s`);

  const track = document.createElement("div");
  track.className = `stats-marquee-track stats-marquee-track-${row.direction}`;

  const doubled = [...row.items, ...row.items];
  doubled.forEach((item) => {
    track.appendChild(createChip(item));
  });

  shell.appendChild(track);
  return shell;
}

function createInstitutionMarqueeRow(row, rowClass) {
  const shell = document.createElement("div");
  shell.className = `institution-marquee-row ${rowClass}`;
  shell.style.setProperty("--marquee-duration", `${row.duration}s`);

  const track = document.createElement("div");
  track.className = `institution-marquee-track institution-marquee-track-${row.direction}`;

  const doubled = [...row.items, ...row.items];
  doubled.forEach((institution) => {
    const card = document.createElement("div");
    card.className = "institution-card";
    card.innerHTML = `<img src="${institution.file}" alt="${institution.name} logo" loading="lazy" />`;
    track.appendChild(card);
  });

  shell.appendChild(track);
  return shell;
}

function buildInstitutionRows(institutions, rowCount = 3) {
  if (!institutions.length) return [];

  const actualRowCount = Math.min(rowCount, institutions.length);
  const buckets = Array.from({ length: actualRowCount }, () => []);

  institutions.forEach((institution, index) => {
    buckets[index % actualRowCount].push(institution);
  });

  return buckets
    .map((bucket, rowIndex) => ({
      items: fillInstitutionRow(bucket, 4),
      direction: rowIndex % 2 === 0 ? "left" : "right",
      duration: 16 + rowIndex * 1,
    }))
    .filter((row) => row.items.length);
}

function fillInstitutionRow(items, minCount = 4) {
  if (!items.length) return [];
  const filled = [...items];
  let index = 0;
  while (filled.length < minCount) {
    filled.push(items[index % items.length]);
    index += 1;
  }
  return filled;
}

function getInstitutionRowCount(count) {
  if (count <= 4) return 1;
  if (count <= 8) return 2;
  return 3;
}

function createMarqueeBlock(rows) {
  const block = document.createElement("div");
  block.className = "stats-marquee-block";

  rows.forEach((row, index) => {
    block.appendChild(createMarqueeRow(row, index % 2 === 0 ? "is-even" : "is-odd"));
  });

  return block;
}

function createChip(text) {
  const span = document.createElement("span");
  span.className = "chip";
  span.textContent = text;
  return span;
}

function createTag(text) {
  const span = document.createElement("span");
  span.className = "tag";
  span.textContent = text;
  return span;
}

function normalizeText(value) {
  return (value || "").trim().toLowerCase();
}

function matchesSensor(dataset, sensorName) {
  if (!sensorName) return true;
  return dataset.sensorNames.some((name) => normalizeText(name).includes(normalizeText(sensorName)));
}

function matchesLabels(dataset, labels) {
  if (!labels.length) return true;

  const includeLabels = FILTER_LABELS.filter(
    (item) => labels.includes(item.key) && item.mode === "include"
  ).map((item) => item.key);
  const excludeLabels = FILTER_LABELS.filter(
    (item) => labels.includes(item.key) && item.mode === "exclude"
  ).map((item) => item.key);

  const matchesIncluded = includeLabels.every((label) => dataset.labels.includes(label));
  const matchesExcluded = excludeLabels.every((label) => !dataset.labels.includes(label));

  return matchesIncluded && matchesExcluded;
}

function getFilteredDatasets() {
  return state.data.datasets.filter((dataset) => {
    const matchesDatasetName =
      !state.filters.datasetName ||
      normalizeText(dataset.name).includes(normalizeText(state.filters.datasetName));
    const matchesType = !state.filters.dataType || dataset.type === state.filters.dataType;
    const matchesKind =
      !state.filters.sensorKind || dataset.sensorKinds.includes(state.filters.sensorKind);
    return (
      matchesDatasetName &&
      matchesType &&
      matchesKind &&
      matchesSensor(dataset, state.filters.sensorName) &&
      matchesLabels(dataset, state.filters.labels)
    );
  });
}

function renderLabelFilterChips() {
  const target = document.getElementById("filter-label-tags");
  if (!target) return;

  target.innerHTML = "";

  FILTER_LABELS.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = item.label;
    button.setAttribute("aria-pressed", state.filters.labels.includes(item.key) ? "true" : "false");
    button.classList.toggle("is-active", state.filters.labels.includes(item.key));
    button.addEventListener("click", () => {
      const next = state.filters.labels.includes(item.key)
        ? state.filters.labels.filter((label) => label !== item.key)
        : [...state.filters.labels, item.key];
      state.filters.labels = next;
      state.currentPage = 1;
      renderLabelFilterChips();
      renderPreview();
    });
    target.appendChild(button);
  });
}

function populateOverview() {
  const { overview, statistics } = state.data;
  document.getElementById("hero-title").textContent = overview.title;
  document.getElementById("hero-slogan").textContent = overview.slogan;
  document.getElementById("hero-description").textContent = overview.description;

  const summary = document.getElementById("hero-summary");
  summary.innerHTML = "";

  [
    { value: formatNumber(statistics.datasetCount), label: "Datasets indexed" },
    { value: formatNumber(statistics.uniqueSensorCount), label: "Unique sensors" },
    { value: formatNumber(statistics.totalTrajectoryCount), label: "Trajectories" },
    { value: formatNumber(statistics.totalFrameCount), label: "Frames" },
  ].forEach((item) => {
    const card = document.createElement("div");
    card.className = "summary-card";
    card.innerHTML = `<span class="summary-value">${item.value}</span><span class="summary-label">${item.label}</span>`;
    summary.appendChild(card);
  });
}

function renderHeroSensorBackground() {
  const topRow = document.getElementById("hero-sensor-row-top");
  const bottomRow = document.getElementById("hero-sensor-row-bottom");
  const sensors = state.data.sensors || [];

  topRow.innerHTML = "";
  bottomRow.innerHTML = "";

  if (!sensors.length) {
    return;
  }

  const duplicated = [...sensors, ...sensors];

  duplicated.forEach((sensor, index) => {
    const card = document.createElement("div");
    card.className = "hero-sensor-card";
    card.innerHTML = `
      <div class="hero-sensor-image-shell">
        <img src="${sensor.file}" alt="" loading="lazy" />
      </div>
      <span>${sensor.name}</span>
    `;

    (index % 2 === 0 ? topRow : bottomRow).appendChild(card.cloneNode(true));
  });

  duplicated.forEach((sensor, index) => {
    const card = document.createElement("div");
    card.className = "hero-sensor-card";
    card.innerHTML = `
      <div class="hero-sensor-image-shell">
        <img src="${sensor.file}" alt="" loading="lazy" />
      </div>
      <span>${sensor.name}</span>
    `;

    (index % 2 === 0 ? bottomRow : topRow).appendChild(card);
  });
}

function buildPieChart(title, counts) {
  const entries = Object.entries(counts);
  const total = entries.reduce((sum, [, value]) => sum + value, 0) || 1;

  const shell = document.createElement("div");
  shell.className = "pie-card";
  shell.innerHTML = `<h4>${title}</h4>`;

  const body = document.createElement("div");
  body.className = "pie-shell";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 42 42");
  svg.classList.add("pie-svg");

  let offset = 0;
  entries.forEach(([label, value], index) => {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    const percentage = (value / total) * 100;
    if (percentage <= 0) {
      return;
    }
    circle.setAttribute("cx", "21");
    circle.setAttribute("cy", "21");
    circle.setAttribute("r", "15.915");
    circle.setAttribute("fill", "transparent");
    circle.setAttribute("stroke", STATS_COLORS[index % STATS_COLORS.length]);
    circle.setAttribute("stroke-width", "8");
    circle.setAttribute("stroke-dasharray", `${percentage} ${100 - percentage}`);
    circle.setAttribute("stroke-dashoffset", `${-offset}`);
    offset += percentage;
    svg.appendChild(circle);
  });

  const legend = document.createElement("div");
  legend.className = "legend";

  entries.forEach(([label, value], index) => {
    const item = document.createElement("div");
    item.className = "legend-item";
    item.innerHTML = `
      <span class="legend-swatch" style="background:${STATS_COLORS[index % STATS_COLORS.length]}"></span>
      <span>${label}</span>
      <strong>${value}</strong>
    `;
    legend.appendChild(item);
  });

  body.append(svg, legend);
  shell.appendChild(body);
  return shell;
}

function buildStatsCard(key) {
  const card = document.createElement("article");
  card.className = "stats-card white-panel";
  card.dataset.key = key;

  const { statistics } = state.data;

  if (key === "overview") {
    card.innerHTML = `
      <div class="stats-card-head">
        <span class="stats-card-kicker">Overview</span>
      </div>
      <h3>Core scale</h3>
      <div class="stats-grid">
        <div class="metric"><strong>${formatNumber(statistics.datasetCount)}</strong><span>data sources</span></div>
        <div class="metric"><strong>${formatNumber(statistics.uniqueSensorCount)}</strong><span>unique sensors</span></div>
        <div class="metric"><strong>${formatNumber(statistics.totalTaskCount)}</strong><span>tasks</span></div>
        <div class="metric"><strong>${formatNumber(statistics.totalTrajectoryCount)}</strong><span>trajectories</span></div>
        <div class="metric"><strong>${formatNumber(statistics.totalFrameCount)}</strong><span>frames</span></div>
      </div>
    `;
    return card;
  }

  if (key === "sensors") {
    card.innerHTML = `
      <div class="stats-card-head">
        <span class="stats-card-kicker">Sensors</span>
      </div>
      <h3>Sensor collection</h3>
    `;
    card.appendChild(createMarqueeBlock(statistics.sensorCollectionRows || []));
    return card;
  }

  if (key === "datasets") {
    card.innerHTML = `
      <div class="stats-card-head">
        <span class="stats-card-kicker">Datasets</span>
      </div>
      <h3>Dataset collection</h3>
    `;
    card.appendChild(createMarqueeBlock(statistics.datasetCollectionRows || []));
    return card;
  }

  card.innerHTML = `
    <div class="stats-card-head">
      <span class="stats-card-kicker">Distribution</span>
    </div>
    <h3>Distribution snapshot</h3>
  `;
  const pieRow = document.createElement("div");
  pieRow.className = "pie-row";
  pieRow.append(
    buildPieChart("Data type", statistics.dataTypeCounts),
    buildPieChart("Sensor type", statistics.sensorKindCounts)
  );
  card.appendChild(pieRow);
  return card;
}

function renderStats() {
  const stage = document.getElementById("stats-stage");
  if (!stage.children.length) {
    STAT_KEYS.forEach((key) => {
      const card = buildStatsCard(key);
      card.addEventListener("click", () => handleStatsCardClick(key));
      stage.appendChild(card);
    });
  }

  updateStatsPositions();
}

function updateStatsPositions() {
  const stage = document.getElementById("stats-stage");
  const positionMap = new Map(
    state.statsSpatialOrder.map((key, index) => [key, STATS_POSITIONS[index]])
  );

  [...stage.children].forEach((card) => {
    const position = positionMap.get(card.dataset.key);
    card.dataset.pos = position;
    card.classList.toggle("stats-card-side", position === "left" || position === "right");
  });
}

function handleStatsCardClick(key) {
  const leftKey = state.statsSpatialOrder[0];
  const rightKey = state.statsSpatialOrder[3];

  if (key === rightKey) {
    rotateStats(1);
  } else if (key === leftKey) {
    rotateStats(-1);
  }
}

function rotateStats(direction) {
  const order = [...state.statsSpatialOrder];
  state.statsSpatialOrder =
    direction > 0 ? [...order.slice(1), order[0]] : [order[3], ...order.slice(0, 3)];
  updateStatsPositions();
}

function populateFilters() {
  const dataTypeSelect = document.getElementById("filter-data-type");
  const sensorKindSelect = document.getElementById("filter-sensor-kind");
  const datasetSuggestions = document.getElementById("dataset-suggestions");
  const suggestions = document.getElementById("sensor-suggestions");
  const contributeSuggestions = document.getElementById("contribute-sensor-suggestions");

  const dataTypes = ["gripper", "dexhand", "human"];
  const sensorKinds = ["image", "array", "state"];

  dataTypes.forEach((type) => {
    const option = document.createElement("option");
    option.value = type;
    option.textContent = type;
    dataTypeSelect.appendChild(option);
  });

  sensorKinds.forEach((kind) => {
    const option = document.createElement("option");
    option.value = kind;
    option.textContent = kind;
    sensorKindSelect.appendChild(option);
  });

  state.data.statistics.allDatasetNames.forEach((datasetName) => {
    const option = document.createElement("option");
    option.value = datasetName;
    datasetSuggestions.appendChild(option);
  });

  state.data.statistics.allSensors.forEach((sensor) => {
    const option = document.createElement("option");
    option.value = sensor;
    suggestions.appendChild(option.cloneNode(true));
    option.value = sensor;
    contributeSuggestions.appendChild(option);
  });

  renderLabelFilterChips();
}

function renderPreview() {
  const grid = document.getElementById("preview-grid");
  const count = document.getElementById("preview-count");
  const pageStatus = document.getElementById("page-status");
  const pageJump = document.getElementById("page-jump");
  const filtered = getFilteredDatasets();
  const pages = chunk(filtered, PAGE_SIZE);
  const pageCount = Math.max(1, pages.length);

  state.currentPage = Math.min(state.currentPage, pageCount);
  const currentItems = pages[state.currentPage - 1] || [];

  grid.innerHTML = "";
  count.textContent = `${filtered.length} dataset${filtered.length === 1 ? "" : "s"} shown`;
  pageStatus.textContent = `Page ${state.currentPage} / ${pageCount}`;
  pageJump.value = String(state.currentPage);
  pageJump.max = String(pageCount);

  document.getElementById("page-prev").disabled = state.currentPage <= 1;
  document.getElementById("page-next").disabled = state.currentPage >= pageCount;

  if (!currentItems.length) {
    grid.innerHTML = `<div class="empty-state white-panel">No datasets match the current filters.</div>`;
    return;
  }

  currentItems.forEach((dataset) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "dataset-card white-panel";
    button.addEventListener("click", () => openDatasetModal(dataset.id));

    const tags = [
      dataset.type,
      `${formatNumber(dataset.task)} tasks`,
      `${formatNumber(dataset.trajectory)} trajs`,
      ...dataset.sensorKinds.map((kind) => `${kind} sensor`),
      ...dataset.labels,
    ];

    button.innerHTML = `
      <div class="dataset-card-media">
        ${
          dataset.video
            ? `<video class="dataset-video" src="${dataset.video}" muted playsinline loop preload="metadata"></video>`
            : `<div class="empty-state">No preview video</div>`
        }
      </div>
      <div class="dataset-card-body">
        <h3>${dataset.name}</h3>
        <div class="tag-row"></div>
      </div>
    `;

    const tagRow = button.querySelector(".tag-row");
    tags.forEach((tag) => tagRow.appendChild(createTag(tag)));

    grid.appendChild(button);
  });

  grid.querySelectorAll("video").forEach((video) => {
    video.addEventListener("mouseenter", () => video.play().catch(() => {}));
    video.addEventListener("focus", () => video.play().catch(() => {}));
    video.addEventListener("mouseleave", () => video.pause());
  });
}

function renderInstitutions() {
  const marquee = document.getElementById("institution-marquee");
  const maintainers = document.getElementById("maintainers");
  const { institutions, institutionRows = [], keeperContacts = [] } = state.data;

  marquee.innerHTML = "";

  if (!institutions.length) {
    marquee.innerHTML = `
      <div class="institution-card">
        <strong>Logo directory is currently empty</strong>
        <span>Add files to <code>sources/00_institutions</code> to populate this section.</span>
      </div>
      <div class="institution-card">
        <strong>Community-ready section</strong>
        <span>The marquee will render every logo found in the source folder.</span>
      </div>
    `;
  } else {
    const rows = institutionRows.length
      ? institutionRows
      : buildInstitutionRows(institutions, getInstitutionRowCount(institutions.length));

    rows.forEach((row, index) => {
      marquee.appendChild(createInstitutionMarqueeRow(row, index % 2 === 0 ? "is-even" : "is-odd"));
    });
  }

  const contactsText = keeperContacts.length
    ? keeperContacts
        .map(
          (contact) =>
            `${contact.homepage ? `<a href="${contact.homepage}" target="_blank" rel="noreferrer">${contact.name}</a>` : contact.name} (${contact.email})`
        )
        .join(", ")
    : '<a href="https://harijay900.github.io/Mingjie-Zhou/" target="_blank" rel="noreferrer">Mingjie Zhou</a> (22301050033@m.fudan.edu.cn), <a href="https://michaelyuancb.github.io/" target="_blank" rel="noreferrer">Chengbo Yuan</a> (ycb24@mails.tsinghua.edu.cn)';

  maintainers.innerHTML = `This project is currently maintained by ${contactsText}.`;
}

function renderSensorPreview(sensorName, targetId) {
  const target = document.getElementById(targetId);
  const sensor = state.data.sensors.find((item) => normalizeText(item.name) === normalizeText(sensorName));

  if (!sensor) {
    target.innerHTML = "<p>Select an existing sensor name to preview its reference image.</p>";
    return;
  }

  target.innerHTML = `
    <div>
      <img src="${sensor.file}" alt="${sensor.name}" />
      <strong>${sensor.name}</strong>
    </div>
  `;
}

function renderContributeModalCopy() {
  const target = document.getElementById("contribute-modal-copy");
  const contribute = state.data.contribute || {};
  const paper = contribute.paper || {
    label: "FTP-1 paper",
    url: "https://ftp1-policy.github.io/paper.pdf",
  };
  const tutorial = contribute.tutorial || {
    label: "FTP-1 data processing tutorial",
    url: "https://github.com/michaelyuancb/ftp1-policy/blob/main/data_processing/README.md",
  };
  const exampleArchive = contribute.exampleArchive || {
    label: "contribution_example.zip",
    url: "contribution_example.zip",
  };
  const uploadPlatforms = contribute.uploadPlatforms || [
    { label: "Hugging Face", url: "https://huggingface.co/" },
    { label: "ModelScope", url: "https://www.modelscope.cn/" },
  ];
  const submissionItems = contribute.submissionItems || [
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
  ];
  const contacts = contribute.contacts || [
    { name: "Mingjie Zhou", email: "22301050033@m.fudan.edu.cn" },
    { name: "Chengbo Yuan", email: "ycb24@mails.tsinghua.edu.cn" },
  ];
  const uploadExampleUrl =
    contribute.uploadExampleUrl || "https://huggingface.co/datasets/MJJJJ1064/FTP-1-Dataset";

  const metadataItem = submissionItems.find((item) => item.name === "metadata.json");
  const videoItem = submissionItems.find((item) => item.name === "video.mp4");
  const sensorItem = submissionItems.find((item) => item.name === "{sensorName}.png");

  const uploadLinksText = uploadPlatforms
    .map(
      (platform) =>
        `<a href="${platform.url}" target="_blank" rel="noreferrer">${platform.label}</a>`
    )
    .join(" or ");

  const contactsText = contacts
    .map(
      (contact) =>
        `${contact.homepage ? `<a href="${contact.homepage}" target="_blank" rel="noreferrer">${contact.name}</a>` : contact.name} (${contact.email})`
    )
    .join(", ") || '<a href="https://harijay900.github.io/Mingjie-Zhou/" target="_blank" rel="noreferrer">Mingjie Zhou</a> (22301050033@m.fudan.edu.cn)';

  target.innerHTML = `
    <p>
      Please follow the format defined in the
      <a href="${paper.url}" target="_blank" rel="noreferrer">${paper.label}</a>
      to organize the data you submit. The tactile labels should follow the definitions of
      <strong>Tactile Function Area</strong> and
      <strong>Morphology-Aware Tactile Token Space (MTTS)</strong> in the paper, and the action labels
      should follow the definition of <strong>Unified Action Space (UAS)</strong>. Please use
      <code>zarr</code> format to store the dataset. For the required data keys, field definitions, and
      processing details, please refer to the
      <a href="${tutorial.url}" target="_blank" rel="noreferrer">${tutorial.label}</a>.
      Please make sure your data processing format is correct, which is very important for improving the
      data format definition and overall quality of the OXT project.
    </p>
    <p>
      To contribute your tactile manipulation data to open-x-tactile, please provide
      <code>metadata.json</code>, <code>video.mp4</code>, and one sensor image per sensor named as
      <code>{sensorName}.png</code>. <code>metadata.json</code> ${metadataItem?.description || ""}.
      <code>video.mp4</code> ${videoItem?.description || ""}. <code>{sensorName}.png</code>
      ${sensorItem?.description || ""}. We recommend that <code>video.mp4</code> uses a square
      resolution. A detailed example could be downloaded
      at <a href="${exampleArchive.url}" download>${exampleArchive.label}</a>. After that, please package
      your dataset and upload it to ${uploadLinksText}. An upload example is available at
      <a href="${uploadExampleUrl}" target="_blank" rel="noreferrer">${uploadExampleUrl}</a>.
    </p>
    <p>
      To keep sensor naming as consistent as possible, please first check below whether your sensor already
      exists in the <strong>current datasets</strong>. If it does, we recommend using the
      <strong>same sensor name</strong>.
    </p>
    <p>
      After you complete the preparation above, please contact open-x-tactile data collection team:
      ${contactsText} (only one person contact needed, if not reply than please contact another).
    </p>
  `;
}

function attachModalHandlers() {
  const contributeModal = document.getElementById("contribute-modal");
  const datasetModal = document.getElementById("dataset-modal");

  document.getElementById("open-contribute").addEventListener("click", () => {
    contributeModal.showModal();
  });

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog").close());
  });

  [contributeModal, datasetModal].forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inDialog =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inDialog) {
        dialog.close();
      }
    });
  });

  document.getElementById("contribute-sensor-input").addEventListener("input", (event) => {
    renderSensorPreview(event.target.value, "contribute-sensor-preview");
  });

  renderSensorPreview("", "contribute-sensor-preview");
}

function openDatasetModal(datasetId) {
  const dataset = state.data.datasets.find((item) => item.id === datasetId);
  if (!dataset) return;

  const content = document.getElementById("dataset-modal-content");

  const downloadRows = dataset.urls.length
    ? [
        {
          label: "Download Links",
          value: dataset.urls
            .map((url) => `<a href="${url}" target="_blank" rel="noreferrer">${url}</a>`)
            .join("<br />"),
        },
      ]
    : [];

  const referenceRows = dataset.reference.length
    ? dataset.reference.map((item) => ({
        label: item.label,
        value:
          item.label === "Website"
            ? `<a href="${item.value}" target="_blank" rel="noreferrer">${item.value}</a>`
            : item.value,
      }))
    : [];

  const infoRows = [
    ...dataset.metadataOrder.filter((row) => row.label === "Name"),
    ...downloadRows,
    ...dataset.metadataOrder.filter((row) => row.label !== "Name"),
    ...referenceRows,
  ];

  content.innerHTML = `
    <p class="eyebrow">Dataset Preview</p>
    <h3>${dataset.name}</h3>
    <div class="tag-row" style="margin:14px 0 24px">
      ${[dataset.type, ...dataset.sensorKinds, ...dataset.labels].map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>
    <div class="dataset-modal-layout">
      <div class="detail-stack">
        <div class="modal-video-shell">
          ${
            dataset.video
              ? `<video class="modal-video" src="${dataset.video}" controls playsinline preload="metadata"></video>`
              : `<div class="empty-state">No preview video available.</div>`
          }
        </div>
        <div class="detail-block">
          <h4>Sensors</h4>
          <div class="sensor-gallery">
            ${
              dataset.sensorDetails.length
                ? dataset.sensorDetails
                    .map(
                      (sensor) => `
                        <div class="sensor-card">
                          ${
                            sensor.image
                              ? `<img src="${sensor.image}" alt="${sensor.name}" />`
                              : `<div class="empty-state">No image</div>`
                          }
                          <strong>${sensor.name}</strong>
                          <span>${sensor.kind}</span>
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No sensor image metadata provided.</div>`
            }
          </div>
        </div>
      </div>
      <div class="detail-stack">
        <div class="detail-block">
          <h4>Metadata details</h4>
          <div class="detail-list">
            ${infoRows
              .map(
                (row) => `
                  <div class="detail-item">
                    <span class="detail-label">${row.label}</span>
                    <div class="detail-value">${row.value}</div>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("dataset-modal").showModal();
}

function attachFilterHandlers() {
  const jumpToPage = () => {
    const pageCount = Math.max(1, chunk(getFilteredDatasets(), PAGE_SIZE).length);
    const rawValue = Number(document.getElementById("page-jump").value);
    const nextPage = Math.min(pageCount, Math.max(1, Number.isFinite(rawValue) ? rawValue : state.currentPage));
    state.currentPage = nextPage;
    renderPreview();
  };

  document.getElementById("filter-dataset-name").addEventListener("input", (event) => {
    state.filters.datasetName = event.target.value;
    state.currentPage = 1;
    renderPreview();
  });

  document.getElementById("filter-data-type").addEventListener("change", (event) => {
    state.filters.dataType = event.target.value;
    state.currentPage = 1;
    renderPreview();
  });

  document.getElementById("filter-sensor-kind").addEventListener("change", (event) => {
    state.filters.sensorKind = event.target.value;
    state.currentPage = 1;
    renderPreview();
  });

  document.getElementById("filter-sensor-name").addEventListener("input", (event) => {
    state.filters.sensorName = event.target.value;
    state.currentPage = 1;
    renderPreview();
  });

  document.getElementById("page-prev").addEventListener("click", () => {
    if (state.currentPage > 1) {
      state.currentPage -= 1;
      renderPreview();
    }
  });

  document.getElementById("page-next").addEventListener("click", () => {
    const totalPages = Math.max(1, chunk(getFilteredDatasets(), PAGE_SIZE).length);
    if (state.currentPage < totalPages) {
      state.currentPage += 1;
      renderPreview();
    }
  });

  document.getElementById("page-jump").addEventListener("change", jumpToPage);
  document.getElementById("page-jump").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      jumpToPage();
    }
  });
}

async function init() {
  state.data = window.__SITE_DATA__;
  if (!state.data) {
    throw new Error("Site data is not available.");
  }

  populateOverview();
  renderContributeModalCopy();
  renderHeroSensorBackground();
  renderStats();
  populateFilters();
  attachFilterHandlers();
  renderPreview();
  renderInstitutions();
  attachModalHandlers();
}

init().catch((error) => {
  console.error(error);
  document.getElementById("hero-title").textContent = "Failed to load site data";
});
