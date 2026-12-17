import express from "express";

import CustomerController from "../controllers/customer.controller.js";

import protect from "../middleware/auth.middleware.js";
import authorizedRoles from "../middleware/authorizedRoles.js";

const router = express.Router();

//All customer routes require Authentication
router.use(protect);

//GET /api/customers
router.get(
    '/',
    authorizedRoles('admin', 'manager'),
    CustomerController.getAllCustomers
)

//GET /api/customers/:id
router.get(
    '/:id',
    authorizedRoles('admin', 'manager', 'customer'),
    CustomerController.getCustomerById
)

//POST /api/customers
router.post(
    '/',
    authorizedRoles('admin', 'manager'),
    CustomerController.createCustomer
)

//PATCH /api/customer/:id
router.patch(
    '/:id',
    authorizedRoles('admin', 'manager', 'customer'),
    CustomerController.updateCustomer
)

//DELETE /api/customer/:id
router.delete(
    '/:id',
    authorizedRoles('admin'),
    CustomerController.deactivateCustomer
)

export default router;