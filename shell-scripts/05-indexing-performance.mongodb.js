/* global use, db */
// MongoDB Playground
// 05 - Indexing and Performance: Indexes, explain plans

use('mastery_db');

db.employees.drop();

// Insert dummy data
const employees = [];
for (let i = 0; i < 1000; i++) {
  employees.push({
    empId: i,
    department: i % 2 === 0 ? "Engineering" : "Sales",
    salary: 50000 + (Math.random() * 50000)
  });
}
db.employees.insertMany(employees);

// Create a compound index
db.employees.createIndex({ department: 1, salary: -1 });

// View execution plan using explain()
const explainPlan = db.employees.find({ 
  department: "Engineering", 
  salary: { $gt: 75000 } 
}).explain("executionStats");

console.log("Index used:", explainPlan.queryPlanner.winningPlan.inputStage.indexName);
console.log("Documents examined:", explainPlan.executionStats.totalDocsExamined);
console.log("Execution time (ms):", explainPlan.executionStats.executionTimeMillis);
