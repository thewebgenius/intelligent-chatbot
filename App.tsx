
import React from 'react';
import ChatWindow from './components/ChatWindow';

const App: React.FC = () => {
  return (
    <main className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white font-sans">
      <div className="flex-grow flex items-center justify-center p-4">
        <ChatWindow />
      </div>
    </main>
  );
};

export default App;
