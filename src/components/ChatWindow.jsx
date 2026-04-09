import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

const ChatWindow = ({ messages, isLoading }) => {
  const scrollRef = useRef(null);

  // Auto-scroll to bottom whenever messages or loading state changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isLoading]);

  return (
    <div className="chat-window" ref={scrollRef}>
      {messages.length === 0 && (
        <div className="empty-chat">
          <h2>Welcome to AI Chat</h2>
          <p>Start a conversation or generate an image!</p>
        </div>
      )}
      
      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}
      
      {isLoading && <TypingIndicator />}
    </div>
  );
};

export default ChatWindow;