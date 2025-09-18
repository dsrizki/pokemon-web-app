import cors from 'cors';
import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import routes from './routes';
import { errorHandler } from './middlewares/error';

export const app = express();

// -----------------------------
// Middleware
// -----------------------------
app.use(cors({ origin: '*' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// -----------------------------
// API Routes
// -----------------------------
app.get('/api/test', async (req: Request, res: Response) => {
    res.status(200).send('Congratulations! API is working!');
});

// Mount other API routes
app.use('/api', routes);

// -----------------------------
// Serve React SPA
// -----------------------------
const clientBuildPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientBuildPath));

// -----------------------------
// Error Handling Middleware
// -----------------------------
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    errorHandler(err, req, res, next);
});

export default app;
