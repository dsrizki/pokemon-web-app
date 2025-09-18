import http from 'http';
import { app } from './app';
import { initDB } from './db/db';
import dotenv from 'dotenv';

dotenv.config();

// const server = http.createServer(app);
const PORT = Number(process.env.PORT) || 8080;

initDB().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Listening to port ${PORT}`);
    });
});
