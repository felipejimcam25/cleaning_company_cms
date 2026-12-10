const cookieOptions = {
    httpOnly: true, //JS CANNOT ACCESS TO THE JWT COOKIE
    secure: process.env.NODE_ENV === 'production', //HTTPS REQUIRED IN PRODUCTION
    sameSite: 'lax', //HELPS PROTECT AGAINST CSFR
    maxAge: 60 * 60 * 1000, //COOKIE EXPIRES AFTER ONE HOUR
    path: '/' //COOKIE IS AVAILABLE THROUGHOUT YOUR API
}

export default cookieOptions;