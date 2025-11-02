
import React from 'react';

const ChatHeader: React.FC = () => {
  return (
    <header className="flex items-center p-4 border-b border-gray-700 bg-gray-900/30">
      <div className="relative flex items-center space-x-3">
         <div className="relative">
            <span className="absolute text-green-500 right-0 bottom-0">
                <svg width="20" height="20">
                    <circle cx="8" cy="8" r="8" fill="currentColor"></circle>
                </svg>
            </span>
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-bold text-lg">
              G
            </div>
        </div>
        <div className="flex flex-col leading-tight">
          <div className="text-xl font-medium text-gray-100">Gemini Assistant</div>
          <p className="text-sm text-green-400">Online</p>
        </div>
      </div>
    </header>
  );
};

export default ChatHeader;
