import express from "express";
import morgan from "morgan";
import cors from 'cors'
import cookieParser from "cookie-parser";
import helmet from "helmet";

import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import customerRoutes from './routes/customerRoutes.js';

const app = express();

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))
app.use(cookieParser())
app.use(helmet())

app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/customers', customerRoutes)


app.use((req, res) => {
    return res.status(404).json({
        error: "Route not Found :("
    })
})

export default app;