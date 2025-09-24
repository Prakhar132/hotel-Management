const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const SchemaManager = require('../database/schemaManager');

const dbPath = path.join(__dirname, '../../hotel_management.db');
const db = new sqlite3.Database(dbPath);

// Initialize database with proper schema management
const schemaManager = new SchemaManager(db);

// Initialize database on startup
db.serialize(async () => {
    try {
        await schemaManager.initializeDatabase();
    } catch (error) {
        console.error('Failed to initialize database:', error);
        process.exit(1);
    }
});

// Add utility methods to database instance
db.getTableInfo = (tableName) => schemaManager.getTableInfo(tableName);
db.listTables = () => schemaManager.listTables();

module.exports = db;
