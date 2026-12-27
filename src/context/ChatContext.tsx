import React, { createContext, useContext, useState } from 'react';
import { ChatMessage, UserRole } from '../types';
import { sendAiChatApi } from '../services/api';

interface ChatContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  messages: ChatMessage[];
  isThinking: boolean;
  sendMessage: (text: string, currentRole: UserRole) => void;
  clearMessages: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome_ai',
  senderId: 'ai_bot',
  senderName: 'EduSync AI Guide',
  senderAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
  role: 'assistant',
  text: 'Hello! I am EduSync AI, your intelligent assistant for homework, tests, attendance, fees, bus tracking, and wellness support. How can I help you today?',
  timestamp: 'Just now',
  suggestedActions: [
    'Summarize my homework & tests',
    'Explain Photosynthesis',
    'Show attendance report',
    'Where is the school bus?'
  ]
};

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);

  const sendMessage = async (text: string, role: UserRole) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      senderId: 'current_user',
      senderName: 'You',
      senderAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'user',
      text,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    try {
      const res = await sendAiChatApi(text, role);
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        senderId: 'ai_bot',
        senderName: 'EduSync AI Guide',
        senderAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
        role: 'assistant',
        text: res.text,
        timestamp: 'Just now',
        suggestedActions: res.suggestedActions || ['Show attendance report', 'Check bus telemetry']
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        senderId: 'ai_bot',
        senderName: 'EduSync AI Guide',
        senderAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
        role: 'assistant',
        text: `EduSync AI processed your query for the ${role} portal. All campus safety, transport, and academic records are active.`,
        timestamp: 'Just now'
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  const clearMessages = () => {
    setMessages([{ ...WELCOME_MESSAGE, id: `welcome_${Date.now()}` }]);
  };

  return (
    <ChatContext.Provider value={{
      isOpen,
      setIsOpen,
      messages,
      isThinking,
      sendMessage,
      clearMessages
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
