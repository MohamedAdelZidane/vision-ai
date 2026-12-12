export default function ChatInput({ input, setInput, onSend, onStop, isStreaming }) {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        onSend();
      }
    };
  
    return (
      <div className="chat-input">
        <textarea
          className="chat-input__textarea"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message... (Enter to send, Shift+Enter for new line)"
          rows={1}
          disabled={isStreaming}
        />
        {isStreaming ? (
          <button className="chat-input__btn chat-input__btn--stop" onClick={onStop}>
            Stop
          </button>
        ) : (
          <button
            className="chat-input__btn chat-input__btn--send"
            onClick={onSend}
            disabled={!input.trim()}
          >
            Send
          </button>
        )}
      </div>
    );
  }