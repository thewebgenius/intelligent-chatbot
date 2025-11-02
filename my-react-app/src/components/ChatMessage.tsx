import React from 'react';

interface ChatMessageProps {
  sender: string;
  content: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ sender, content }) => {
  return (
    <div className="flex items-start mb-2">
      <span className="font-bold mr-2">{sender}:</span>
      <span>{content}</span>
    </div>
  );
};

export default ChatMessage;