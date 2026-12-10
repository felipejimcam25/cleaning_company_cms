import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';

const protect = (req, res, next) => {
    //Get JWT from HTTP-ONLY cookie
    const token = req.cookies?.token;

    //check if token exists
    if(!token) {
        return next(new AppError('Athentication Required', 401));
    }

    try {
        //Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        //Attach authentication user to request
        req.user = decoded;

        // Continue to the next middleware/controller
        next()
    } catch (err) {
        return next(new AppError('Invalid or expired token', 401))
    }
}

export default protect;