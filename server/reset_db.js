const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        rejectUnauthorized: false
    }
});

const resetDB = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Connected to database.');

        // Drop existing table
        await connection.query('DROP TABLE IF EXISTS users');
        console.log('Dropped users table.');

        // Create new table
        const createTableQuery = `
            CREATE TABLE users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                userId VARCHAR(255) UNIQUE NOT NULL,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                phone VARCHAR(20)
            )
        `;

        await connection.query(createTableQuery);
        console.log('Recreated users table with correct schema.');

        connection.release();
        process.exit(0);
    } catch (err) {
        console.error('Error resetting database:', err);
        process.exit(1);
    }
};

resetDB();
