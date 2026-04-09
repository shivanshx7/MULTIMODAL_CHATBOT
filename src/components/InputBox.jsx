import React, { useState, useRef, useEffect } from 'react';
import PromptChips from './PromptChips';

const InputBox = ({ onSendMessage, onGenerateImage, isLoading }) => {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [text]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleImageGen = () => {
    if (text.trim() && !isLoading) {
      onGenerateImage(text);
      setText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChipSelect = (suggestion, isImage) => {
    if (isImage) {
      onGenerateImage(suggestion);
    } else {
      onSendMessage(suggestion);
    }
  };

  return (
    <div className="input-area-container">
      <PromptChips onSelect={handleChipSelect} />
      
      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            rows="1"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message or image prompt..."
            disabled={isLoading}
            className="chat-textarea"
          />
          <div className="char-count">{text.length}</div>
        </div>
        
        <div className="button-group">
          <button 
            onClick={handleSubmit} 
            disabled={!text.trim() || isLoading} 
            className="send-btn"
            title="Send Message"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
            <span>Send</span>
          </button>
          
          <button
            type="button"
            onClick={handleImageGen}
            disabled={!text.trim() || isLoading}
            className="image-btn"
            title="Generate Image"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            <span>Studio</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InputBox;