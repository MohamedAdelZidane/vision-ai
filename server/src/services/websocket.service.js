import { WebSocketServer } from 'ws';

export const setupWebSocket = (server) => {
  const wss = new WebSocketServer({ server });

  wss.on('connection', (socket) => {
    console.log('WebSocket client connected');

    socket.on('message', (data) => {
      const message = data.toString();

      console.log('Received:', message);

      socket.send(`Server received: ${message}`);
    });

    socket.on('close', () => {
      console.log('WebSocket client disconnected');
    });

    socket.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  return wss;
};