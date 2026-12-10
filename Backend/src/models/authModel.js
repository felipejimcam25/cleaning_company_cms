import pool from "../config/database.js";

const createUser = async (email, passwordHash, role = 'customer') => {
    const query = `
    INSERT INTO users (email, password_hash, role)
    VALUES ($1, $2, $3)
    RETURNING id, email, role, created_at
    `

    const result = await pool.query(query, [
        email,
        passwordHash,
        role
    ])

    return result.rows[0];

}

const findUserByEmail = async (email) => {
    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `


    const result = await pool.query(query, [ email ]);

    return result.rows[0];
}


const AuthModel = {
    createUser,
    findUserByEmail
}

export default AuthModel;