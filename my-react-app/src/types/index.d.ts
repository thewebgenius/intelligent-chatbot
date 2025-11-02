// This file contains TypeScript type definitions used throughout the application.

export interface ChatMessage {
  id: string;
  content: string;
  sender: string;
  timestamp: Date;
}

export interface User {
  id: string;
  name: string;
}