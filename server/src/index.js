import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import http from 'http';

import config from './config.js';
import chatRoutes from './routes/chat.js';
import { errorHandler } from './middleware/errorHandler.js';
import { setupWebSocket } from './services/websocket.service.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: config.cors.origin }));
app.use(morgan('dev'));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/chat', chatRoutes);

app.use(errorHandler);


// create underlying HTTP server
const server = http.createServer(app);


// attach WebSocket to the same server
setupWebSocket(server);


// start ONE server
server.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
});