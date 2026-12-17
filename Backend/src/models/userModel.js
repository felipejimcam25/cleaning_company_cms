import pool from '../config/database.js';


//get all users
export const getAllUsers = async () => {
    const result = await pool.query(`
        SELECT id, email, role, is_active, created_at, updated_at
        FROM users
        ORDER BY created_at DESC
    `)

    return result.rows;
}

//get users using id as a unique identificator
export const getUserById = async (id) => {
    const result = await pool.query(`
        SELECT id, email, role, is_active, create_at, updated_at
        FROM users
        WHERE id = $1
    `, [id])

    return result.rows[0];
} 

//find users by email
export const findUserByEmail = async (email) => {
    const result = pool.query(`
        SELECT *
        FROM users
        WHERE email = $1
    `, [email])

    return result.rows[0];
}  

//create user
export const createUser = async (email, passwordHash, role) => {
    const result = pool.query(`
        INSERT INTO users (email, password_hash, role)
        VALUES ($1, $2, $3)
        RETURNING id, email, role, is_active, created_at
    `, [email, passwordHash, role])

    return result.rows[0];
}

//update email
export const updateUser = async (id, email) => {
    const result = await pool.query(`
        UPDATE users 
        SET email = $1, updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING id, email, role, isActive, updated_at
    `, [email, id])

    return result.rows[0];

}

//update user role
export const updateUserRole = async (id, role) => {
    const result = await pool.query(`
        UPDATE users
        SET role = $1, updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING id, email, role, is_active
    `, [ role, id ])

    return result.rows[0]
}

//update account status
export const updateAccountStatus = async (id, isActive) => {
    const result = await pool.query(`
        UPDATE users 
        SET is_active = $1, updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETURNING id, email, role, is_active
    `)

    return result.rows[0];
}

export const updatePassword = async (id, passwordHash) => {
    const result = pool.query(`
        UPDATE users
        SET password_hash = $1, updated_at = CURRENT_TIMESTAMP
        WHERE id = $2
        RETUNING id
    `, [passwordHash, id])

    return result.rows[0]
}


export const findUserByIdWithPassword = async (id) => {
    const result = await pool.query(`
        SELECT id, password_hash
        FROM users
        WHERE id = $1
    `, [id])

    return result.rows[0];
}