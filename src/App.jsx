import React, { useState } from 'react';
import ChatWindow from './components/ChatWindow';
import InputBox from './components/InputBox';
import { query, generateImage } from './services/api';
import './App.css';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (text) => {
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: text,
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await query({
        model: "Qwen/Qwen3-1.7B:featherless-ai",
        messages: [
          { role: "system", content: "You are a helpful and creative AI assistant." },
          ...messages
            .filter(m => m.type === 'text')
            .map(m => ({
              role: m.sender === 'user' ? 'user' : 'assistant',
              content: m.content
            })),
          { role: "user", content: text }
        ],
      });

      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        content: response.choices[0].message.content,
        type: 'text',
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        content: "Sorry, I encountered an error. Please try again.",
        type: 'text',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateImage = async (prompt) => {
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: `Generate image: ${prompt}`,
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const imageUrl = await generateImage(prompt);
      
      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        content: imageUrl,
        type: 'image',
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        content: "Failed to generate image. Please try a different prompt.",
        type: 'text',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>AI Chat & Studio</h1>
        <p>Qwen-3 Text + SDXL Image Generation</p>
      </header>
      
      <main className="chat-container">
        <ChatWindow messages={messages} isLoading={isLoading} />
        <InputBox 
          onSendMessage={handleSendMessage} 
          onGenerateImage={handleGenerateImage}
          isLoading={isLoading} 
        />
      </main>
      
      <footer className="app-footer">
        <button className="clear-btn" onClick={() => setMessages([])}>
          Clear Conversation
        </button>
      </footer>
    </div>
  );
}

export default App;