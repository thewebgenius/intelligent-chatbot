import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ChatMessage {
  id: number;
  content: string;
  sender: string;
}

interface ChatContextType {
  messages: ChatMessage[];
  sendMessage: (message: string, sender: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const sendMessage = (message: string, sender: string) => {
    const newMessage: ChatMessage = {
      id: messages.length + 1,
      content: message,
      sender,
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };

  return (
    <ChatContext.Provider value={{ messages, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = (): ChatContextType => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};