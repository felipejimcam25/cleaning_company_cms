const errorMiddleware = (err, req, res, next) => {
    
    const statusCode = err.status || 500;

    //Log detail errors in development
    if(process.env.NODE_ENV !== 'production') {
        console.error(err);
        
    }

    res.status(statusCode).json({
        success: false,
        status: err.status || "error",
        message: err.isOperational ? err.message : 'Internal Server Error'
    })

}

export default errorMiddleware;