import pool from "../config/database.js";

const getAllCustomers = async () => {
    const result = await pool.query(`
        SELECT
        customer.id,
        customer.user_id,
        custumer.name,
        custumer.phone,
        custumer.address,
        custumer.zip_code,
        user.email,
        user.is_active,
        custumer.created_at
        FROM customers customer
        JOIN users user ON customer.user_id = user.id
        ORDER BY customer.id ASC
    `)

    return result.rows;
}

const getCustomerById = async (id) => {
    const result = await pool.query(`
        SELECT
        customer.id,
        customer.user_id,
        custumer.name,
        custumer.phone,
        custumer.address,
        custumer.zip_code,
        user.email,
        user.is_active,
        custumer.created_at
        FROM customers customer
        JOIN users user ON customer.user_id = user.id
        WHERE custumer.id = $1
    `, [id])

    return result.rows[0];
} 

const findCustomerByUserId = async (id) => {
    const result = pool.query(`
        SELECT * FROM customers WHERE user_id = id
    `, [id])

    return result.rows[0];
}


const createCustomer = async ( {
    email,
    password_hash,
    name,
    phone,
    address,
    zipCode
} ) => {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const userResult = await client.query(`
            INSERT INTO users (email, password_hash, role)
            VALUES ($1, $2, 'customer')
            RETURNING id
        `, [email, password_hash])

        const userId = userResult.rows[0].id;

        //CREATE CUSTOMER
        const customerResult = await client.query(`
            INSERT INTO customers
            (user_id, name, phone, address, zip_code)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *
        `, [ userId, name, phone, address, zipCode ])

        await client.query('COMMIT');

        return {
            ...customerResult.rows[0],
            email
        }

    } catch (err) {
        await client.query('ROLLBACK');
        throw err
    } finally {
        client.release();
    }

}

const updateCustomer = async (id, {
    name,
    phone,
    address,
    zipCode
}) => {
    const result = await pool.query(`
        UPDATE customers
        SET
        name = COALESCE($1, name),
        phone = COALESCE($2, phone),
        address = COALESCE($3, address),
        zip_code = COALESCE($4, zip_code)
        WHERE id = $5
        RETURNING *
    `, [ name, phone, address, zipCode, id ])

    return result.rows[0];

}

const deactivateCustomer = async (id) => {
    const result = await pool.query(`
        UPDATE users
        SET is_active = FALSE
        WHERE id = (
            SELECT user_id
            FROM customers
            WHERE id = $1
        )
        RETURNING id
    `, [id])
}

const CustomerModel = {
    getAllCustomers,
    getCustomerById,
    findCustomerByUserId,
    createCustomer,
    updateCustomer,
    deactivateCustomer
}

export default CustomerModel;
