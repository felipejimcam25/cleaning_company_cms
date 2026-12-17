import * as UserService from '../services/user.service.js';

//GET /api/users
export const getAllUsers = async (req, res) => {
    const users = await UserService.getAllUsers();

    res.status(200).json({
        success: true,
        result: users.length,
        data: users
    })
} 


// GET /api/users/:id
export const getUserById = async (req, res) => {
    const user = await UserService.getUserById(req.params.id)

    res.status(200).json({
        success: true,
        data: user
    })
} 

//POST /api/users
export const createUser = async (req, res) => {
    const user = await UserService.createUser(req.body);

    res.status(200).json({
        success: true,
        message: 'User created successfully',
        data: user
    })
}

//PATCH /api/users/:id
export const updateUser = async (req, res) => {
    const user = await UserService.updateUser(
        req.params.id,
        req.body
    )

    res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: user
    })
}

//PATCH /api/users/:id/role
export const changeUserRole = async (req, res) => {
    const user = await UserService.changeUserRole(
        req.params.id,
        req.body.role,
        req.user.id
    )

    res.status(200).json({
        success: true,
        message: 'User role updated successfully',
        data: user
    })
}

//Patch /api/users/:id/status
export const changeUserStatus = async (req, res) => {
    const user = await UserService.changeUserStatus(
        req.params.id,
        req.body.is_active,
        req.user.id
    )

    res.status(200).json({
        success: true,
        message: 'Status updated successfully',
        data: user
    })
}

//GET /api/user/me
export const getMyProfile = async (req, res) => {
    const user = await UserService.getMyProfile(req.user.id)

    res.status(200).json({
        success: true,
        data: user
    })
}

//PATCH /api/users/me
export const updateMyProfile = async (req, res) => {
    const user = await UserService.updateMyprofile(
        req.user.id,
        req.body
    )

    res.status(200).json({
        success: true,
        message: 'Profile updated succesfully',
        data: user
    })
}

//PATCH /api/users/me/password
export const changePassword = async (req, res) => {
    const result = await UserService.changePassword(
        req.user.id,
        req.body.currentPassword,
        req.body.newPassword
    )

    res.status(200).json({
        success: true,
        message: result.message
    })
}