import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import AuthModel from '../models/authModel.js'
import AppError from '../utils/AppError.js'

const register = async (email, password) => {
    const existingUser = await AuthModel.findUserByEmail(email)

    if(existingUser) {
        throw new Error('Email is already registered')
    }

    //HASHING PASSWORD
    const passwordHash = await bcrypt.hash(password, 12);

    //CREATE USER
    const user = await AuthModel.createUser(
        email,
        passwordHash,
        'customer'
    )

    return user;

}

const login = async (email, password) => {

    //find user
    const user = await AuthModel.findUserByEmail(email)

    if(!user) throw new AppError('Invalid email or password', 409);


    //compare passwords
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    )

    if(!isPasswordValid) {
        throw new AppError('Invalid email or password', 400)
    }

    //generate token
    const token = jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET_KEY,
        {
            expiresIn: '1h'
        }
    );

    return {
        user: {
            id: user.id,
            email: user.email,
            role: user.role
        },
        token
    }
}


const AuthService = {
    register,
    login
}

export default AuthService;