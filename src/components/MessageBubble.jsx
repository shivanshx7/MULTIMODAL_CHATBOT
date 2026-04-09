import React, { useState } from 'react';

const MessageBubble = ({ message }) => {
  const { sender, content, type } = message;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (type === 'image') {
      const link = document.createElement('a');
      link.href = content;
      link.download = `ai-gen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className={`message-bubble ${sender}`}>
      <div className="sender-info">
        <span className="sender-name">{sender === 'user' ? 'You' : 'AI Assistant'}</span>
        <div className="bubble-actions">
          {type === 'text' && (
            <button onClick={handleCopy} className="action-btn" title="Copy Message">
              {copied ? '✅' : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              )}
            </button>
          )}
          {type === 'image' && (
            <button onClick={handleDownload} className="action-btn" title="Download Image">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="content">
        {type === 'image' ? (
          <div className="image-wrapper">
            <img src={content} alt="AI Generated" className="generated-image" />
            <div className="image-overlay">
              <button onClick={handleDownload} className="download-overlay-btn">
                Download Original
              </button>
            </div>
          </div>
        ) : (
          <p>{content}</p>
        )}
      </div>
      
      <div className="timestamp">
        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};

export default MessageBubble;