import { useState, useEffect } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Header } from '../components/Header';
import { ChatMessage } from '../components/ChatMessage';
import { ChatInput } from '../components/ChatInput';
import { SuggestionCard } from '../components/SuggestionCard';
import { RightPanel } from '../components/RightPanel';
import { EmptyState } from '../components/EmptyState';

/* =======================
   Types
======================= */

interface Message {
  id: string;
  text: string;
  role: "user" | "assistant";
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

interface User {
  email: string | null;
  name?: string;
  photoURL?: string;
}

interface DashboardProps {
  user: {
    email: string;        // non-null
    name?: string;
    photoURL?: string;
  };
}

/* =======================
   DashboardApp Component
======================= */
export default function DashboardApp({ user }: DashboardProps) {
  const [selectedModel, setSelectedModel] = useState("Model 2");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );

  const suggestions = [
    "How can I improve my productivity?",
    "Explain quantum computing",
    "Write a creative story",
    "Help me plan a trip",
  ];

  /* =======================
     Handlers
  ======================= */

  const handleNewChat = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  };

  const handleDeleteConversation = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));

    if (id === activeConversationId) {
      setActiveConversationId(null);
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!activeConversation) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      role: "user",
    };

    // Add user message
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversation.id
          ? {
              ...conv,
              title:
                conv.messages.length === 0
                  ? text.slice(0, 30)
                  : conv.title,
              messages: [...conv.messages, userMessage],
            }
          : conv
      )
    );

    try {
      const historyForAPI = [...activeConversation.messages, userMessage].map(
        (msg) => ({
          role: msg.role,
          content: msg.text,
        })
      );

      const data = await callChatAPI(text, historyForAPI);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.answer,
        role: "assistant",
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? { ...conv, messages: [...conv.messages, botMessage] }
            : conv
        )
      );
    } catch (error) {
      console.error(error);

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversation.id
            ? {
                ...conv,
                messages: [
                  ...conv.messages,
                  {
                    id: (Date.now() + 2).toString(),
                    text: "❌ Erreur de connexion au serveur",
                    role: "assistant",
                  },
                ],
              }
            : conv
        )
      );
    }
  };

  const handleSuggestionClick = (text: string) => {
    if (!activeConversation) {
      handleNewChat();
      setTimeout(() => handleSendMessage(text), 0);
    } else {
      handleSendMessage(text);
    }
  };

  /* =======================
     Render
  ======================= */

  return (
    <div className="h-screen flex bg-[#fefefe] font-sans antialiased">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeId={activeConversationId}
        onNewChat={handleNewChat}
        onSelect={setActiveConversationId}
        onDelete={handleDeleteConversation}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          user={user}
        />


        {/* Chat Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Center Chat */}
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {!activeConversation ||
              activeConversation.messages.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="max-w-4xl mx-auto">
                  {activeConversation.messages.map((message) => (
                    <ChatMessage
                      key={message.id}
                      message={message.text}
                      role={message.role}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Suggestions */}
            {(!activeConversation ||
              activeConversation.messages.length === 0) && (
              <div className="px-6 pb-4">
                <div className="max-w-4xl mx-auto flex flex-wrap gap-2 justify-center">
                  {suggestions.map((text, index) => (
                    <SuggestionCard
                      key={index}
                      text={text}
                      onClick={handleSuggestionClick}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <ChatInput onSend={handleSendMessage} />
          </div>

          {/* Right Panel */}
          <RightPanel />
        </div>
      </div>
    </div>
  );
}

/* =======================
   Backend API
======================= */

async function callChatAPI(
  message: string,
  history: { role: string; content: string }[]
) {
  const response = await fetch("http://127.0.0.1:8000/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      history,
    }),
  });

  if (!response.ok) {
    throw new Error("Erreur backend");
  }

  return response.json();
}

