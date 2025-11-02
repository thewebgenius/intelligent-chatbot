
import React, { useRef, useEffect } from 'react';
import { Message } from '../types';
import ChatMessage from './ChatMessage';
import LoadingIndicator from './LoadingIndicator';

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const messageEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const hasLoadingPlaceholder = messages.length > 0 && messages[messages.length - 1].sender === 'AI' && messages[messages.length - 1].text === '';

  return (
    <div className="flex-grow p-4 overflow-y-auto custom-scrollbar">
      <div className="flex flex-col space-y-4">
        {messages.map((msg, index) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {hasLoadingPlaceholder && <LoadingIndicator />}
        <div ref={messageEndRef} />
      </div>
    </div>
  );
};

export default MessageList;
