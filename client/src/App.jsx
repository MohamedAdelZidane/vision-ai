import { useChat } from './hooks/useChat';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import './App.css';

export default function App() {
  const { messages, input, setInput, isStreaming, send, stop, clear } = useChat();

  return (
    <div className="app">
      <header className="app__header">
        <span className="app__title">Chat</span>
        <button className="app__clear" onClick={clear}>Clear</button>
      </header>
      <main className="app__body">
        <MessageList messages={messages} />
      </main>
      <footer className="app__footer">
        <ChatInput
          input={input}
          setInput={setInput}
          onSend={send}
          onStop={stop}
          isStreaming={isStreaming}
        />
      </footer>
    </div>
  );
}