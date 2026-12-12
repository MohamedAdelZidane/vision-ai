import { useEffect, useRef, useState } from 'react';

const useWebSocket = () => {
  const socketRef = useRef(null);

  const [connected, setConnected] = useState(false);
  const [lastMessage, setLastMessage] = useState('');

  useEffect(() => {
    const socket = new WebSocket('ws://localhost:3000');

    socketRef.current = socket;

    socket.onopen = () => {
      console.log('WebSocket connected');
      setConnected(true);
    };

    socket.onmessage = (event) => {
      console.log('Message from server:', event.data);

      setLastMessage(event.data);
    };

    socket.onclose = () => {
      console.log('WebSocket disconnected');
      setConnected(false);
    };

    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };

    return () => {
      socket.close();
    };
  }, []);

  const sendMessage = (message) => {
    if (socketRef.current?.readyState !== WebSocket.OPEN) {
      console.log('WebSocket is not connected');
      return;
    }

    socketRef.current.send(message);
  };

  return {
    connected,
    lastMessage,
    sendMessage,
  };
};

export default useWebSocket;