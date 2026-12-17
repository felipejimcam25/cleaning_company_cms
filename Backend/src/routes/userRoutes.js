import express from "express";

import * as UserController from '../controllers/user.controller.js'

import protect from '../middleware/auth.middleware.js'
import authorizedRoles from '../middleware/authorizedRoles.js'

const router = express.Router();

//All routes require authentication
router.use(protect);

//Own profile routes
router.get('/me', UserController.getMyProfile);

router.patch('/me', UserController.updateMyProfile);

router.patch('/me/password', UserController.changePassword);

//User management
router.get(
    '/:id',
    authorizedRoles('admin', 'manager'),
    UserController.getUserById
)

router.post(
    '/',
    authorizedRoles('admin'),
    UserController.createUser
)

router.patch(
    '/:id/role',
    authorizedRoles('admin'),
    UserController.changeUserRole
)

router.patch(
    '/:id/status',
    authorizedRoles('admin'),
    UserController.changeUserStatus
)

router.patch(
    '/:id',
    authorizedRoles('admin'),
    UserController.updateUser
)

export default router;
