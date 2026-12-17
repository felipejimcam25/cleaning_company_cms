import bcrypt from 'bcrypt';
import CustomerModel from '../models/customerModel.js';
import AppError from '../utils/AppError.js';

const getAllCustomers = async () => {
    return await CustomerModel.getAllCustomers();
}

const getCustomerById = async (id, user) => {
    const customer = await CustomerModel.getCustomerById(id)

    if(!customer) {
        throw new AppError('Customer Not Found', 404);
    }

    //customers can only access their own profile
    if(user.role === 'customer' !== Number(user.id)) {
        throw new AppError('You cannot access this customer profile')
    }

    return customer
}

const createCustomer = async (data) => {
    const { email, password, name, phone, address, zipCode } = data

    if(!email || !password || !name || !phone || !address || !zipCode) {
        throw new AppError('All customer fields are required', 400)
    }

    if(password.length < 8) {
        throw new AppError('Password must contain at least 8 characters', 400)
    }

    const passwordHash = await bcrypt.hash(password, 12);

    try {

        return await CustomerModel.createCustomer({
            email: email.toLowerCase().trim(),
            password_hash: passwordHash,
            name,
            phone,
            address,
            zipCode
        })

    } catch (err) {
        if (err.code === '23505') {
            throw new AppError('Email is already registered', 409)
        }

        return err;
    }
}

const updateCustomer = async (id, data, user) => {
    const customer = await CustomerModel.getCustomerById(id);

    if(!customer) {
        throw new AppError('Customer Not Found', 404);
    }

    //Check ownership
    if(user.role === 'customer' && Number(customer.user_id) !== Number(user.id)) {
        throw new AppError('You cannot update this customer profile', 403)
    }

    const { name, phone, address, zipCode } = data;

    if(
        name === undefined &&
        phone === undefined &&
        address === undefined &&
        zipCode === undefined
    ) {
        throw new AppError('No valid fields provided for update', 400)
    }

    return await CustomerModel.updateCustomer(id, {
        name,
        phone,
        address,
        zipCode
    })

}

const deactivateCustomer = async (id) => {
    const customer = await CustomerModel.getCustomerById(id);

    if(!customer) {
        throw new AppError('Customer Not Found', 404);
    }

    await CustomerModel.deactivateCustomer(id);

    return { message: 'Customer account deactivated successfully' }
}


const CustomerService = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deactivateCustomer
}

export default CustomerService