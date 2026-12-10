import pool from "../config/database.js";

const testConnection = async () => {
    try {
        const result = await pool.query('SELECT NOW()');

        console.log('PostgreSQL connected successfully');
        console.log('Database Time: ', result.rows[0].now);
        
    } catch (err) {
        console.error('Database connection Failed', err.message)
    } finally {
        await pool.end();
    }
}

testConnection()