const { connectDB, closeDB } = require('./config/db');
const UserRepository = require('./repositories/UserRepository');

async function main() {
    try {
        // 1. Establish Database Connection
        const db = await connectDB();

        // 2. Instantiate Repository
        const userRepo = new UserRepository(db);

        // 3. Clear previous test data
        await userRepo.clearAll();

        // 4. Perform Business Logic Operations
        console.log("Inserting new users...");
        await userRepo.createUser({ name: "David", role: "Admin", score: 95 });
        await userRepo.createUser({ name: "Eva", role: "User", score: 88 });
        await userRepo.createUser({ name: "Frank", role: "User", score: 72 });

        console.log("Fetching top scoring users...");
        const topUsers = await userRepo.findUsers({ score: { $gte: 85 } });
        
        console.log("Top Users Found:");
        console.table(topUsers.map(u => ({ Name: u.name, Role: u.role, Score: u.score })));

    } catch (error) {
        console.error("Application Error:", error);
    } finally {
        // 5. Always ensure the connection is closed gracefully
        await closeDB();
    }
}

// Execute the script
main();
