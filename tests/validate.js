"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "data/products.json"), "utf8"));
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "assets/js/app.js"), "utf8");
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
const approved = [
  ["Unknown books", "https://amzn.to/4f0psll"],
  ["Hot Wheels Sprint Circuit", "https://amzn.to/3XPGTiC"],
  ["Jellycat Bagel Gift", "https://amzn.to/4AOBrei"],
  ["Christmas Puzzle 100 Pieces", "https://amzn.to/48LAF5K"],
  ["Exploding Kittens Drawing Game", "https://amzn.to/4tmjVeR"],
  ["Customers are the Answer to Everything", "https://amzn.to/4j6yfVj"]
];
assert.equal(catalog.products.length, 6, "catalog must contain exactly six products");
assert.equal(new Set(catalog.products.map(p => p.url)).size, 6, "product URLs must be unique");
for (let i = 0; i < approved.length; i++) {
  assert.equal(catalog.products[i].name, approved[i][0], `approved item ${i + 1} name changed`);
  assert.equal(catalog.products[i].url, approved[i][1], `approved item ${i + 1} URL changed`);
  assert.ok(catalog.products[i].url.startsWith("https://"), "all affiliate links must use HTTPS");
}
assert.match(html, /Affiliate disclosure/i);
assert.match(html, /product-grid/);
assert.match(app, /sponsored nofollow noopener noreferrer/);
assert.match(app, /target = "_blank"/);
assert.doesNotMatch(app, /innerHTML/);
assert.doesNotMatch(html, /amzn\.to\//, "affiliate URLs belong only in the approved data file");
assert.match(readme, /exactly six/i);
assert.match(readme, /Owner-approved/i);
console.log("PASS: six approved items, exact names and URLs, disclosure, safe rendering and direct sponsored links.");
