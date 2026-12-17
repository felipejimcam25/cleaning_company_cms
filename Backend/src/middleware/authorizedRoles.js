import AppError from "../utils/AppError.js";

const authorizedRoles = (...allowedRoles) => {
    return (req, res, next) => {
        //check authentication
        if(!req.user) {
            return next(
                new AppError('Authentication required', 401)
            )
        }

        //check authorization
        if(!allowedRoles.includes(req.user.role)) {
            return next(
                new AppError('You are not authorized to perform this action', 403)
            )
        }

        next()
    }
}

export default authorizedRoles;