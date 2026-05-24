const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'app.db');  // path to database file
const sqlPath = path.join(__dirname, 'model.sql');       // path to model.sql — was missing!
const seedPath = path.join(__dirname, 'seed.sql');       // path to seed.sql

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Could not connect', err.message);
    } else {
        console.log('Connected to database');

        db.run('PRAGMA foreign_keys = ON', (err) => {   // only one PRAGMA call now
            if (err) console.error('PRAGMA error:', err.message);

            const sql = fs.readFileSync(sqlPath, 'utf8');  // sqlPath is now defined above

            db.exec(sql, (err) => {
                if (err) {
                    console.error('Error running model.sql', err.message);
                } else {
                    console.log('Tables ready');

                    db.get('SELECT COUNT(*) as count FROM artists', [], (err, row) => {
                        if (err) console.error(err.message);

                        if (row.count === 0) {
                            // database is fresh, run the seed
                            const seed = fs.readFileSync(seedPath, 'utf8');
                            db.exec(seed, (err) => {
                                if (err) console.error('Seed error:', err.message);
                                else console.log('Data seeded successfully');
                            });
                        } else {
                            console.log('Data already exists, skipping seed');
                        }
                    });
                }
            });
        });
    }
});

module.exports = db;