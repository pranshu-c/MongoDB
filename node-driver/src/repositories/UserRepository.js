/**
 * UserRepository encapsulates all database interactions for the User entity.
 * This abstracts the MongoDB driver logic away from the business layer.
 */
class UserRepository {
    constructor(db) {
        this.collection = db.collection('node_users');
    }

    /**
     * Creates a new user in the database.
     * @param {Object} userData 
     * @returns {Object} The inserted ID.
     */
    async createUser(userData) {
        try {
            const result = await this.collection.insertOne({
                ...userData,
                createdAt: new Date()
            });
            return result.insertedId;
        } catch (error) {
            console.error("UserRepository.createUser Error:", error);
            throw new Error("Could not create user");
        }
    }

    /**
     * Finds users based on specific criteria.
     * @param {Object} query 
     * @returns {Array} List of users.
     */
    async findUsers(query = {}) {
        try {
            return await this.collection.find(query).toArray();
        } catch (error) {
            console.error("UserRepository.findUsers Error:", error);
            throw new Error("Could not fetch users");
        }
    }

    /**
     * Clears the user collection (useful for testing/resetting state).
     */
    async clearAll() {
        await this.collection.deleteMany({});
    }
}

module.exports = UserRepository;
