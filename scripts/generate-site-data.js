const fs = require("fs");
const path = require("path");
const { buildSiteData } = require("./site-data-builder");

const root = process.cwd();
const rootJsonFile = path.join(root, "site-data.json");
const rootJsFile = path.join(root, "site-data.js");

const payload = buildSiteData(root);
fs.writeFileSync(rootJsonFile, JSON.stringify(payload, null, 2));

const jsPayload = `window.__SITE_DATA__ = ${JSON.stringify(payload, null, 2)};\n`;
fs.writeFileSync(rootJsFile, jsPayload);

console.log(`Generated ${path.relative(root, rootJsonFile)}`);
