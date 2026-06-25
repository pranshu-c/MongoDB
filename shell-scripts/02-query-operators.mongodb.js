/* global use, db */
// MongoDB Playground
// 02 - Query Operators: Logical and Element operators

use('mastery_db');

db.products.drop();
db.products.insertMany([
  { name: "Laptop", price: 1200, category: "electronics", inStock: true },
  { name: "Mouse", price: 25, category: "electronics", inStock: false },
  { name: "Desk", price: 300, category: "furniture", inStock: true },
  { name: "Chair", price: 150, category: "furniture" } // Note: missing inStock field
]);

// Logical $and / $or
const affordableElectronics = db.products.find({
  $and: [
    { category: "electronics" },
    { price: { $lt: 1000 } }
  ]
}).toArray();
console.log("Affordable Electronics:", affordableElectronics);

const inStockOrFurniture = db.products.find({
  $or: [
    { inStock: true },
    { category: "furniture" }
  ]
}).toArray();

// Element operator $exists
const missingStockField = db.products.find({
  inStock: { $exists: false }
}).toArray();
console.log("Products missing inStock field:", missingStockField);
