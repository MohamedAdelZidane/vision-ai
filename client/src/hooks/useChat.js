import { useState, useRef, useCallback } from 'react';
import { sendMessage } from '../services/api';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef(null);

  const addMessage = (role, content) => {
    setMessages(prev => [...prev, { role, content }]);
  };

  const updateLastMessage = (chunk) => {
    setMessages(prev => {
      const updated = [...prev];
      updated[updated.length - 1] = {
        ...updated[updated.length - 1],
        content: updated[updated.length - 1].content + chunk,
      };
      return updated;
    });
  };

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || isStreaming) return;

    const userMessage = { role: 'user', content: text };
    const history = [...messages, userMessage];

    setInput('');
    setMessages([...history, { role: 'assistant', content: '' }]);
    setIsStreaming(true);

    abortRef.current = new AbortController();

    try {
      await sendMessage(
        history,
        (chunk) => updateLastMessage(chunk),
        abortRef.current.signal
      );
    } catch (err) {
      if (err.name === 'AbortError') return;
      updateLastMessage('\n\n_Error: ' + err.message + '_');
    } finally {
      setIsStreaming(false);
    }
  }, [input, messages, isStreaming]);

  const stop = useCallback(() => {
    abortRef.current?.abort();
    setIsStreaming(false);
  }, []);

  const clear = useCallback(() => {
    setMessages([]);
    setInput('');
  }, []);

  return { messages, input, setInput, isStreaming, send, stop, clear };
}