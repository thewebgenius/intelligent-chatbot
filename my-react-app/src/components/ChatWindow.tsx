import React, { useState, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import { useChat } from '../hooks/useChat';

const ChatWindow: React.FC = () => {
  const { messages, sendMessage } = useChat();
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  useEffect(() => {
    const chatWindow = document.getElementById('chat-window');
    if (chatWindow) {
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full w-full max-w-md border border-gray-700 rounded-lg overflow-hidden">
      <div id="chat-window" className="flex-grow p-4 overflow-auto">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
      </div>
      <div className="flex p-2">
        <input
          type="text"
          className="flex-grow p-2 border border-gray-600 rounded"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Type your message..."
        />
        <button
          className="ml-2 p-2 bg-blue-600 hover:bg-blue-500 text-white rounded"
          onClick={handleSendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWindow;