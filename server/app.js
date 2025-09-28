import express, { json } from 'express';
import cors from 'cors';
import path from 'path';
import { createServer } from 'http';
import { routesInit } from './routes/config_routes.js';
import './db/connectDB.js';
const app = express();
app.use(cors({
    origin: 'http://localhost:5173'
}));
app.use(json({ strict: false }));

routesInit(app);
const server = createServer(app);
let port = 3000;
server.listen(port);