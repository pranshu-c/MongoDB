/* global use, db */
// MongoDB Playground
// 01 - CRUD Basics: Create, Read, Update, Delete operations

use('mastery_db');

// Drop collection to ensure a clean state for the script
db.users.drop();

// 1. CREATE (Insert)
db.users.insertMany([
  { _id: 1, name: "Alice", age: 28, status: "active", tags: ["developer", "gaming"] },
  { _id: 2, name: "Bob", age: 35, status: "inactive", tags: ["design", "photography"] },
  { _id: 3, name: "Charlie", age: 22, status: "active", tags: ["developer", "music"] }
]);

// 2. READ (Find)
// Find all active users
const activeUsers = db.users.find({ status: "active" }).toArray();
console.log("Active Users:", activeUsers);

// 3. UPDATE
// Update one document
db.users.updateOne(
  { name: "Bob" },
  { 
    $set: { status: "active" },
    $inc: { age: 1 } // increment age by 1
  }
);

// 4. DELETE
// Delete inactive users (if any remain)
const deleteResult = db.users.deleteMany({ status: "inactive" });
console.log("Deleted Count:", deleteResult.deletedCount);
