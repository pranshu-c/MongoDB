/* global use, db */
// MongoDB Playground
// 03 - Array Methods: $push, $pull, $unwind, and array querying

use('mastery_db');

db.posts.drop();
db.posts.insertOne({
  title: "MongoDB Array Operators",
  tags: ["database", "nosql", "mongodb"],
  comments: [
    { user: "Alice", text: "Great post!" },
    { user: "Bob", text: "Very helpful." }
  ]
});

// $push - Add an element to an array
db.posts.updateOne(
  { title: "MongoDB Array Operators" },
  { $push: { tags: "backend" } }
);

// $pull - Remove elements from an array matching a condition
db.posts.updateOne(
  { title: "MongoDB Array Operators" },
  { $pull: { tags: "nosql" } }
);

// Querying arrays: find documents where tags contains exactly 'database' and 'mongodb'
const docs = db.posts.find({ tags: { $all: ["database", "mongodb"] } }).toArray();
console.log("Docs with specific tags:", docs);

// Aggregation $unwind - Deconstructs an array field from the input documents to output a document for each element
const unwound = db.posts.aggregate([
  { $unwind: "$comments" },
  { $project: { _id: 0, title: 1, "comments.user": 1 } }
]).toArray();
console.log("Unwound Comments:", unwound);
