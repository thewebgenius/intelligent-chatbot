
import React from 'react';
import { Message, Sender } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  const wrapperClasses = `flex items-end ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `px-4 py-3 rounded-2xl max-w-xs md:max-w-md lg:max-w-lg break-words transition-all duration-300 ${
    isUser
      ? 'bg-blue-600 text-white rounded-br-none'
      : 'bg-gray-700 text-gray-200 rounded-bl-none'
  }`;
  
  // Do not render empty AI message placeholders. LoadingIndicator will be used instead.
  if (message.sender === Sender.AI && message.text.trim() === '') {
    return null;
  }

  return (
    <div className={wrapperClasses}>
      {!isUser && (
         <div className="w-8 h-8 mr-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
            G
         </div>
      )}
      <div className={bubbleClasses}>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
