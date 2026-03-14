import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
console.log("SERVER STARTUP - Gemini Key Loaded:", !!process.env.GEMINI_API_KEY);

const { default: connectDB } = await import('./config/db.js');
const { default: authRoutes } = await import('./routes/authRoutes.js');
const { default: resumeRoutes } = await import('./routes/resumeRoutes.js');
const { default: aiRoutes } = await import('./routes/aiRoutes.js');

connectDB();

const app = express();
app.use(express.json());

const corsOptions = {
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5174',
    ],
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
};
app.use(cors(corsOptions));


app.get('/', (req, res) => {
    res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
