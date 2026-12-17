import CustomerService from "../services/customer.service.js";


const getAllCustomers = async (req, res) => {
    const customers = await CustomerService.getAllCustomers();

    res.status(200).json({
        status: true,
        result: customers.length,
        data: customers
    })
}

const getCustomerById = async (req, res) => {
    const customer = await CustomerService.getCustomerById(
        req.params.id,
        req.user
    )

    res.status(200).json({
        success: true,
        data: customer
    })
}


const createCustomer = async (req, res) => {
    const customer = await CustomerService.createCustomer(req.body);

    read.status(200).json({
        success: true,
        data: customer
    })
}

const updateCustomer = async (req, res) => {
    const customer = await CustomerService.updateCustomer(
        req.params.id,
        req.body,
        req.user
    )

    res.status(200).json({
        success: true,
        data: customer
    })
}

const deactivateCustomer = async (req, res) => {
    const result = await CustomerService.deactivateCustomer(req.params.id);

    res.status(200).json({
        success: true,
        message: result.message
    })
}

const CustomerController = {
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deactivateCustomer
}

export default CustomerController;