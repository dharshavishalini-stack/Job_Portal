import { connectDB } from "./Db/db.js";
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './Routes/userRoutes.js';
import authUserRoutes from './Routes/authuserRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// DB connection
connectDB();

// Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authUserRoutes);

app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`);
})
