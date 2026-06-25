# MongoDB Mastery Portfolio

A professional engineering portfolio demonstrating advanced MongoDB concepts natively in the MongoDB Shell and through robust Node.js backend integration.

## Architecture

This repository is split into two primary domains:

### 1. `shell-scripts/`
Contains `.mongodb.js` scripts designed to be run directly against the database (via mongosh or VSCode's MongoDB extension). These demonstrate core competency in MongoDB's query language:
- **CRUD Operations**: Complex inserts, updates, and deletes.
- **Query Operators**: Logical, element, and evaluation operators.
- **Array Methods**: Working with embedded documents, `$push`, `$pull`, and `$unwind`.
- **Aggregation Pipeline**: Multi-stage pipelines for data transformation (`$match`, `$group`, `$project`, `$sort`).
- **Indexing & Performance**: Compound index creation and analyzing `explain()` query plans.

### 2. `node-driver/`
A standalone Node.js module demonstrating how to properly integrate MongoDB into a backend service:
- **Connection Pooling**: Managing the `MongoClient` as a singleton to prevent connection leaks.
- **Repository Pattern**: Abstracting database logic away from business logic into a dedicated `UserRepository`.
- **Graceful Shutdowns**: Proper `try/catch/finally` blocks to ensure connections are closed.

## Running the Code

### Prerequisites
- A local MongoDB instance running on `localhost:27017`
- Node.js installed

### Running Node.js Integration
```bash
cd node-driver
npm install
npm start
```
