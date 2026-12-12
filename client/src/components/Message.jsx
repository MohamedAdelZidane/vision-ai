import ReactMarkdown from 'react-markdown';

export default function Message({ role, content }) {
  const isUser = role === 'user';

  return (
    <div className={`message ${isUser ? 'message--user' : 'message--ai'}`}>
      <div className="message__avatar">
        {isUser ? 'U' : 'AI'}
      </div>
      <div className="message__bubble">
        {isUser ? (
          <p>{content}</p>
        ) : (
          <ReactMarkdown>{content || '...'}</ReactMarkdown>
        )}
      </div>
    </div>
  );
}