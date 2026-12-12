import { useState } from 'react';
import useWebSocket from '../hooks/useWebSocket';

const WebSocketPage = () => {
  const [message, setMessage] = useState('');

  const {
    connected,
    lastMessage,
    sendMessage,
  } = useWebSocket();

  const handleSend = () => {
    sendMessage(message);
    setMessage('');
  };

  return (
    <div>
      <h1>WebSocket Demo</h1>

      <p>
        Status:
        {connected ? ' 🟢 Connected' : ' 🔴 Disconnected'}
      </p>

      <input
        type="text"
        value={message}
        placeholder="Enter a message"
        onChange={(event) => setMessage(event.target.value)}
      />

      <button onClick={handleSend}>
        Send
      </button>

      <hr />

      <p>
        Server response: {lastMessage}
      </p>
    </div>
  );
};

export default WebSocketPage;