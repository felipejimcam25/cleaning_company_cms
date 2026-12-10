import pkg from 'pg'
import dotenv from 'dotenv'

dotenv.config();


const { Pool } = pkg;

const pool = new Pool ({
    user: process.env.DBUSER,
    host: process.env.DBHOTS,
    database: process.env.DBNAME,
    password: process.env.DBPASS,
    port: Number(process.env.DBPORT)
})

export default pool;