import { useState, useEffect } from 'react';

interface Message {
  id: number;
  content: string;
  sender: 'user' | 'bot';
}

const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  
  const sendMessage = (content: string) => {
    const newMessage: Message = {
      id: Date.now(),
      content,
      sender: 'user',
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
    
    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        content: `Echo: ${content}`,
        sender: 'bot',
      };
      setMessages((prevMessages) => [...prevMessages, botMessage]);
    }, 1000);
  };

  return {
    messages,
    sendMessage,
  };
};

export default useChat;