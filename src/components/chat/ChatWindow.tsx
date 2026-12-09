import { useEffect, useRef } from "react";
import { useChatStore } from "../../store/useChatStore";
import { MessageBubble } from "./MessageBubble";
import { MessageInput } from "./MessageInput";

export const ChatWindow = () => {
  const activeChat = useChatStore((s) => s.activeChat);
  const chats = useChatStore((s) => s.chats);
  const messages = useChatStore((s) => s.messages);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chat = activeChat ? chats[activeChat] : null;
  const chatMessages = activeChat ? (messages[activeChat] ?? []) : [];

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages.length, activeChat]);

  // Placeholder when no chat is selected
  if (!activeChat || !chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <p className="text-slate-400 text-lg mb-1">Select a chat</p>
          <p className="text-slate-500 text-sm">or start a new conversation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-900 min-w-0">
      {/* Chat Header */}
      <div className="border-b border-slate-700 bg-slate-800 px-6 py-4">
        <h2 className="text-white font-medium">{chat.displayName}</h2>
        <p className="text-slate-400 text-xs mt-0.5 truncate">
          ID: {chat.peerId}
        </p>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
        {chatMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500 text-sm">
              No messages yet. Send the first one!
            </p>
          </div>
        ) : (
          <>
            {chatMessages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Panel */}
      <MessageInput peerId={activeChat} />
    </div>
  );
};
