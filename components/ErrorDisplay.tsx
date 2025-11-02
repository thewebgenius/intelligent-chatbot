
import React from 'react';

interface ErrorDisplayProps {
  error: string | null;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ error }) => {
  if (!error) return null;

  return (
    <div className="p-2 text-center bg-red-800/50 border-t border-b border-red-700/50">
      <p className="text-sm text-red-300">{error}</p>
    </div>
  );
};

export default ErrorDisplay;
