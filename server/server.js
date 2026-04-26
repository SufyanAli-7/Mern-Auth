import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongodb.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';

// Connect to MongoDB
connectDB();


const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
const allowedOrigins = [process.env.CLIENT_URL]; ;

app.use(cors({origin: allowedOrigins, credentials: true}));
app.use(express.json());
app.use(cookieParser());

// Api Endpoints
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Use the auth routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});