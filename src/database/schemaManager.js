const fs = require('fs');
const path = require('path');

class SchemaManager {
    constructor(db) {
        this.db = db;
        this.schemasDir = path.join(__dirname, 'schemas');
        this.seedsDir = path.join(__dirname, 'seeds');
    }

    async executeSQL(sql) {
        return new Promise((resolve, reject) => {
            this.db.run(sql, (err) => {
                if (err) {
                    console.error(`Error executing SQL: ${sql.substring(0, 50)}...`);
                    console.error('Error:', err.message);
                    reject(err);
                } else {
                    resolve();
                }
            });
        });
    }

    async loadSchemaFile(filename) {
        const schemaPath = path.join(this.schemasDir, filename);
        if (!fs.existsSync(schemaPath)) {
            throw new Error(`Schema file not found: ${filename}`);
        }
        
        const content = fs.readFileSync(schemaPath, 'utf8');
        
        // Split into CREATE TABLE and CREATE INDEX statements
        const lines = content.split('\n');
        const createTableLines = [];
        const createIndexLines = [];
        
        let currentSection = 'table';
        
        for (const line of lines) {
            const trimmedLine = line.trim();
            if (trimmedLine.startsWith('-- Create indexes') || trimmedLine.includes('CREATE INDEX')) {
                currentSection = 'index';
            }
            
            if (currentSection === 'table' && !trimmedLine.startsWith('--')) {
                createTableLines.push(line);
            } else if (currentSection === 'index' && trimmedLine.startsWith('CREATE INDEX')) {
                createIndexLines.push(trimmedLine + ';');
            }
        }
        
        return {
            tableSQL: createTableLines.join('\n'),
            indexSQL: createIndexLines
        };
    }

    async loadSeed(filename) {
        const seedPath = path.join(this.seedsDir, filename);
        if (!fs.existsSync(seedPath)) {
            console.warn(`Seed file not found: ${filename}`);
            return;
        }
        
        const seed = fs.readFileSync(seedPath, 'utf8');
        const statements = seed.split(';').filter(stmt => stmt.trim());
        
        for (const statement of statements) {
            if (statement.trim()) {
                await this.executeSQL(statement.trim());
            }
        }
    }

    async initializeDatabase() {
        try {
            console.log('🔧 Initializing database schemas...');
            
            // Schema files in dependency order
            const schemaFiles = [
                'hotels.sql',
                'guests.sql', 
                'languages.sql',
                'rooms.sql',
                'reservations.sql',
                'room_controls.sql',
                'room_services.sql',
                'room_temperature.sql',
                'do_not_disturb.sql',
                'feedback.sql',
                'technical_issues.sql',
                'notifications.sql'
            ];

            const allIndexSQL = [];

            // First pass: Create all tables
            for (const schemaFile of schemaFiles) {
                const { tableSQL, indexSQL } = await this.loadSchemaFile(schemaFile);
                
                if (tableSQL.trim()) {
                    await this.executeSQL(tableSQL);
                    console.log(`✅ Created table from: ${schemaFile}`);
                }
                
                allIndexSQL.push(...indexSQL);
            }

            // Second pass: Create all indexes
            console.log('📊 Creating indexes...');
            for (const indexSQL of allIndexSQL) {
                if (indexSQL.trim()) {
                    await this.executeSQL(indexSQL);
                }
            }
            console.log('✅ All indexes created');

            console.log('🌱 Loading seed data...');
            
            // Load seed data in dependency order
            const seedFiles = [
                'hotels_seed.sql',
                'guests_seed.sql',
                'rooms_seed.sql',
                'reservations_seed.sql'
            ];

            for (const seedFile of seedFiles) {
                await this.loadSeed(seedFile);
                console.log(`✅ Loaded seed: ${seedFile}`);
            }

            // Load additional sample data
            await this.loadAdditionalSeedData();

            console.log('✅ Database initialization completed successfully!');
            
        } catch (error) {
            console.error('❌ Database initialization failed:', error.message);
            throw error;
        }
    }

    async loadAdditionalSeedData() {
        const additionalData = [
            `INSERT OR IGNORE INTO room_controls (reservation_id, master_light, reading_light, master_curtain, master_window, light_mode) VALUES 
             (101, 1, 0, 0, 0, 'Warm'), (102, 0, 1, 1, 1, 'Cool')`,
            
            `INSERT OR IGNORE INTO room_temperature (reservation_id, current_temp, set_temp, hvac_mode) VALUES 
             (101, 23, 23, 'auto'), (102, 21, 22, 'cool')`,
            
            `INSERT OR IGNORE INTO do_not_disturb (reservation_id, is_active, updated_time) VALUES 
             (101, 0, '2025-07-16T14:45:00Z')`,
            
            `INSERT OR IGNORE INTO room_services (service_id, reservation_id, service_type, status, request_time) VALUES 
             (201, 101, 'clean room', 'fulfilled', '2025-07-16T12:21:00Z'),
             (202, 101, 'clean room', 'requested', '2025-07-18T09:00:00Z')`,
            
            `INSERT OR IGNORE INTO notifications (reservation_id, message, is_read, type) VALUES 
             (101, 'Room cleaning request fulfilled', 0, 'success'),
             (101, 'Welcome to Hyatt Regency!', 1, 'info'),
             (102, 'Check-in completed successfully', 1, 'success'),
             (102, 'Room service menu available', 0, 'info')`,
            
            `INSERT OR IGNORE INTO languages (language_name, language_code) VALUES 
             ('English', 'en'), ('Romanian', 'ro'), ('French', 'fr'), ('Spanish', 'es'), ('German', 'de')`
        ];

        for (const sql of additionalData) {
            await this.executeSQL(sql);
        }
    }
}

module.exports = SchemaManager;
