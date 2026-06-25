const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const dbName = process.env.DB_NAME || "mastery_db";

let client;
let dbInstance;

/**
 * Connects to MongoDB and establishes a connection pool.
 * Implements the Singleton pattern to ensure only one connection pool exists.
 */
async function connectDB() {
    if (dbInstance) return dbInstance;

    try {
        client = new MongoClient(uri, {
            maxPoolSize: 10,
            serverSelectionTimeoutMS: 5000,
        });

        await client.connect();
        console.log("✅ Successfully connected to MongoDB pool.");
        
        dbInstance = client.db(dbName);
        return dbInstance;
    } catch (error) {
        console.error("❌ Failed to connect to MongoDB:", error);
        throw error;
    }
}

/**
 * Gracefully closes the database connection.
 */
async function closeDB() {
    if (client) {
        await client.close();
        console.log("MongoDB connection closed.");
    }
}

module.exports = { connectDB, closeDB };
