"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function runAudit() {
  const catalogSource = fs.readFileSync(path.join(__dirname, "catalog.js"), "utf8");
  const context = { window: {} };
  vm.runInNewContext(catalogSource, context, { filename: "catalog.js" });
  const products = context.window.PAWMART_PRODUCT_CATALOG;
  const requiredPets = ["Dogs", "Cats", "Birds", "Fish", "Rabbits", "Hamsters", "Guinea Pigs", "Turtles", "Other small pets"];
  const productIds = new Set();
  const imageUrls = new Set();
  const foundPets = new Set();

  assert.ok(Array.isArray(products), "Product catalog must be an array.");
  assert.ok(products.length >= 100, `Expected at least 100 products; found ${products.length}.`);
  products.forEach((product, index) => {
    assert.ok(product.id && !productIds.has(product.id), `Product ${index + 1} has a missing or duplicate ID.`);
    productIds.add(product.id);
    assert.ok(product.name && product.category && product.brand, `${product.id} is missing name, category, or brand.`);
    assert.ok(Array.isArray(product.pets) && product.pets.length, `${product.id} must have at least one pet type.`);
    product.pets.forEach(pet => {
      assert.ok(requiredPets.includes(pet), `${product.id} uses unsupported pet type "${pet}".`);
      foundPets.add(pet);
    });
    assert.ok(Number.isFinite(product.price) && product.price > 0, `${product.id} must have a positive INR price.`);
    assert.ok(Number.isFinite(product.discountPercent) && product.discountPercent >= 0 && product.discountPercent <= 90, `${product.id} has an invalid discount.`);
    assert.ok(typeof product.description === "string" && product.description.length > 0, `${product.id} needs a description.`);
    assert.ok(Number.isFinite(product.rating) && product.rating >= 0 && product.rating <= 5, `${product.id} has an invalid rating.`);
    assert.ok(Number.isInteger(product.reviewCount) && product.reviewCount >= 0, `${product.id} has an invalid review count.`);
    assert.ok(Number.isInteger(product.stock) && product.stock >= 0, `${product.id} has invalid stock.`);
    assert.ok(Array.isArray(product.options) && product.options.length > 0, `${product.id} needs a purchase option.`);
    assert.ok(product.specifications && Object.keys(product.specifications).length > 0, `${product.id} needs specifications.`);
    assert.ok(product.image && new URL(product.image).protocol === "https:", `${product.id} needs an HTTPS image URL.`);
    assert.ok(!imageUrls.has(product.image), `${product.id} reuses another product's image URL.`);
    imageUrls.add(product.image);
    assert.ok(product.fallbackImage && new URL(product.fallbackImage).protocol === "https:", `${product.id} needs an HTTPS fallback image.`);
  });

  requiredPets.forEach(pet => assert.ok(foundPets.has(pet), `Catalog is missing products for ${pet}.`));
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  ["styles.css", "catalog.js", "script.js"].forEach(reference => {
    assert.ok(html.includes(reference), `index.html does not load ${reference}.`);
  });
  assert.ok(html.indexOf("catalog.js") < html.indexOf("script.js"), "catalog.js must load before script.js.");
  assert.ok(html.includes("photos/14540077/pexels-photo-14540077.jpeg"), "The hero must use a real dog photograph.");
  assert.ok(html.includes("images.unsplash.com/photo-1552053831-71594a27632d"), "The hero must have a real-photo fallback.");
  ["#home", "#shop", "#pets", "#care", "#about", "#contactForm"].forEach(reference => {
    assert.ok(html.includes(`href="${reference}"`), `The navigation must include ${reference}.`);
  });
  assert.ok(html.includes('id="tips"'), "The homepage must include pet-care tips.");
  console.log(`Audit passed: ${products.length} unique products, ${imageUrls.size} unique images, ${foundPets.size} pet categories.`);
}

if (require.main === module) runAudit();

module.exports = runAudit;
