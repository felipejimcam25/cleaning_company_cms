import bcrypt from 'bcrypt';

import * as UserModel from '../models/userModel.js'
import AppError from '../utils/AppError.js'

//Allowed Roles
const ALLOWED_ROLES = [
    'admin', 
    'manager',
    'employee',
    'customer'
];

//VALIDATE USER ID
const validateId = (id) => {
    const userId = Number(id);

    if(!Number.isInteger(userId || userId <= 0)) {
        throw new AppError('Invalid user ID', 400)
    }

    return userId
}


//GET ALL USERS
export const getAllUsers = async () => {
    return await UserModel.getAllUsers();
}

//Get User by ID
export const getUserById = async (id) => {
    const userId = validateId(id);

    const user = await UserModel.getUserById(id);

    if(!user) {
        throw new AppError('User not found', 404);
    }

    return user;
}

//Create User
export const createUser = async ({ email, password, role }) => {
    if(!email || !password || !role) {
        throw new AppError('Email, password, role are required', 400)
    }

    email = email.trim().toLowerCase();

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new AppError('Invalid email address', 400)
    }

    //Customer and employees accounts should be created
    //through their respective profile-management modules
    if(!['admin', 'manager'].includes(role)) {
        throw new AppError('Use customer or employee management to create these accounts', 400)
    }

    if(password.length < 8) {
        throw new AppError('Password must contains at least 8 characters', 400)
    }

    const existingUser = await UserModel.findUserByEmail(email);

    if(existingUser) {
        throw new AppError('Email already registered', 409);
    }

    const passwordHash = await bcrypt.hash(password, 12);

    return await UserModel.createUser(
        email,
        passwordHash,
        role
    )
}

//Update User email
export const updateUser = async (id, { email }) => {
    const userId = validateId(id);

    if(!email || typeof email !== 'string') {
        throw new AppError('Email is required' , 400);
    }

    email = email.trim().toLowerCase();

    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new AppError('Invalid email address', 400)
    }

    const user = await UserModel.getUserById(userId)

    if(!user) {
        throw new AppError('User Not Found', 404)
    }

    const existingUser = await UserModel.findUserByEmail(email)

    if(existingUser && existingUser.id !== userId) {
        throw new AppError('Email already registered', 409)
    }

    return await UserModel.updateUser(userId, email)
}

//change user role
export const changeUserRole = async (id, role, requestedId) => {
    const userId = validateId(id);

    if(!ALLOWED_ROLES.includes(role)) {
        throw new AppError('Invalid user role', 400)
    }

    if(userId === Number(requestedId)) {
        throw new AppError('You cannot change your own role', 403);
    }

    const user = await UserModel.getUserById(userId);

    if(!user) {
        throw new AppError('User Not Found', 404)
    }

    if(user.role === role) {
        return user
    }

    return await UserModel.updateUserRole(userId, role);
} 

//Activate / deactive account
export const changeUserStatus = async (id, isActive, requestedId) => {
    
    const userId = validateId(id);

    if(typeof isActive !== 'boolean') {
        throw new AppError('is_active must be a boolean', 400);
    }

    if(userId === Number(requestedId) && !isActive) {
        throw new AppError('You cannot deactivate your own account', 403);
    }

    const user = await UserModel.getUserById(id);

    if(!user) {
        throw new AppError('User Not Found', 404)
    }

    return await UserModel.updateAccountStatus(userId, isActive);

}


//get authenticated user profile
export const getMyProfile = async (id) => {
    return await getUserById(id);
}

//update athenticated user's profile
export const updateMyprofile = async (id, { email }) => {
    return await updateUser(id, { email })
} 

//change authentication user's password 
export const changePassword = async (id, currentPassword, newPassword) => {
    const userId = validateId(id);

    if(!currentPassword || !newPassword) {
        throw new AppError('Current password and new password are required', 400)
    }

    if(typeof newPassword !== 'string' || newPassword.length < 8) {
        throw new AppError('New password must contain at least 8 characters', 400)
    }

    //we need the password has to verify the current password

    const user = await UserModel.findUserByIdWithPassword(userId)

    if(!user) {
        throw new AppError('User Not Found', 404)
    }

    const passwordMatches = await bcrypt.compare(currentPassword, user.password_hash)

    if(!passwordMatches) {
        throw new AppError('Current password is incorrect', 401)
    }

    const newPasswordHash = await bcrypt.hash(newPassword, 12);

    await UserModel.updatePassword(userId, newPassword);

    return { message: 'Password updated successfully' }

}