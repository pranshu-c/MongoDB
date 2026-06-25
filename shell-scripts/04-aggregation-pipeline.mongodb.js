/* global use, db */
// MongoDB Playground
// 04 - Aggregation Pipeline: Advanced data transformation

use('mastery_db');

db.orders.drop();
db.orders.insertMany([
  { customer: "Alice", total: 150, status: "completed", date: new Date("2023-01-15") },
  { customer: "Bob", total: 50, status: "completed", date: new Date("2023-01-16") },
  { customer: "Alice", total: 200, status: "pending", date: new Date("2023-01-17") },
  { customer: "Charlie", total: 120, status: "completed", date: new Date("2023-01-18") },
  { customer: "Bob", total: 300, status: "completed", date: new Date("2023-01-19") }
]);

// Calculate total revenue per customer for completed orders, sorted by highest revenue
const customerRevenue = db.orders.aggregate([
  { 
    $match: { status: "completed" } 
  },
  { 
    $group: { 
      _id: "$customer", 
      totalRevenue: { $sum: "$total" },
      orderCount: { $sum: 1 }
    } 
  },
  { 
    $sort: { totalRevenue: -1 } 
  },
  {
    $project: {
      _id: 0,
      customer: "$_id",
      totalRevenue: 1,
      averageOrderValue: { $divide: ["$totalRevenue", "$orderCount"] }
    }
  }
]).toArray();

console.log("Revenue Analysis:", customerRevenue);
