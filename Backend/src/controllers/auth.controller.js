import cookieOptions from "../config/cookieOptions.js";
import AuthService from "../services/auth.service.js";
import AppError from "../utils/AppError.js";

const register = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            })
        }

        const user = await AuthService.register(email, password);

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        })

    } catch (err) { 
        next(err)

    }
} 


const login = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        if(!email || !password) {
            throw new AppError('Email and password are required', 400)
        }

        const result = await AuthService.login(email, password)

        //STORE JWT IN HTTP-ONLY COOKIE
        res.cookie('token', result.token, cookieOptions)

        return res.status(200).json({
            success: true,
            message: 'Login successfully',
            data: {
                user: result.user
            }
        })

    } catch (err) {
        next(err)
    }
}

const logout = async (req, res) => {
    res.clearCookie('token', {
        httpOnly: cookieOptions.httpOnly,
        secure: cookieOptions.secure,
        sameSite: cookieOptions.sameSite,
        path: cookieOptions.path
    })

    return res.status(200).json({
        success: true,
        message: 'Logout successfully'
    })
}

const getMe = async (req, res) => {
    return res.status(200).json({
        success: true,
        data: {
            user: req.user
        }
    })
}

const AuthController = {
    register,
    login,
    logout,
    getMe
}

export default AuthController;