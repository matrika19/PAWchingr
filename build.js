"use strict";

const fs = require("node:fs");
const path = require("node:path");
const runAudit = require("./audit.js");

const root = __dirname;
const output = path.join(root, "dist");
const staticFiles = ["index.html", "styles.css", "catalog.js", "script.js"];

function copyDirectory(source, destination) {
  fs.mkdirSync(destination, { recursive: true });
  fs.readdirSync(source, { withFileTypes: true }).forEach(entry => {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) copyDirectory(sourcePath, destinationPath);
    else if (entry.isFile()) fs.copyFileSync(sourcePath, destinationPath);
  });
}

runAudit();
fs.mkdirSync(output, { recursive: true });
staticFiles.forEach(file => fs.copyFileSync(path.join(root, file), path.join(output, file)));

const assets = path.join(root, "assets");
if (fs.existsSync(assets)) {
  if (!fs.statSync(assets).isDirectory()) throw new Error("The assets path must be a directory.");
  copyDirectory(assets, path.join(output, "assets"));
}

console.log("Production build written to dist/.");
