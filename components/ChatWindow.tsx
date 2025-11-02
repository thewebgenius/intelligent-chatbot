
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Sender } from '../types';
import { startChatSession } from '../services/geminiService';
import type { Chat } from '@google/genai';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import ErrorDisplay from './ErrorDisplay';

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial-ai-message',
      text: 'Hello! How can I assist you today?',
      sender: Sender.AI,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
      chatSessionRef.current = startChatSession();
    } catch (e: any) {
      setError(`Failed to initialize chat session: ${e.message}`);
    }
  }, []);

  const handleSendMessage = useCallback(async (inputText: string) => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputText,
      sender: Sender.USER,
    };
    
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      if (!chatSessionRef.current) {
        throw new Error('Chat session not initialized.');
      }

      const stream = await chatSessionRef.current.sendMessageStream({ message: inputText });
      
      let aiResponseText = '';
      const aiMessageId = `ai-${Date.now()}`;

      // Add a placeholder for the AI message
      setMessages(prev => [...prev, { id: aiMessageId, text: '', sender: Sender.AI }]);

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        if (chunkText) {
          aiResponseText += chunkText;
          setMessages(prev =>
            prev.map(msg =>
              msg.id === aiMessageId ? { ...msg, text: aiResponseText } : msg
            )
          );
        }
      }
    } catch (e: any) {
      console.error(e);
      const errorMessage = `An error occurred: ${e.message || 'Please try again.'}`;
      setError(errorMessage);
      setMessages(prev => [...prev, { id: `err-${Date.now()}`, text: errorMessage, sender: Sender.AI }]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return (
    <div className="flex flex-col w-full max-w-3xl h-[90vh] max-h-[700px] bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">
      <ChatHeader />
      <MessageList messages={messages} />
      <ErrorDisplay error={error} />
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default ChatWindow;
