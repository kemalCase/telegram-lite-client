import { useState } from "react";
import { useChatStore } from "../../store/useChatStore";
import { NewChatModal } from "../modals/NewChatModal";

/**
 * Formats the time of the last message for the chat list preview.
 * Today → HH:MM, otherwise → DD.MM.YYYY
 */
const formatPreviewTime = (timestamp?: number): string => {
  if (!timestamp) return "";

  const date = new Date(timestamp);
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  if (isToday) {
    const hh = date.getHours().toString().padStart(2, "0");
    const mm = date.getMinutes().toString().padStart(2, "0");
    return `${hh}:${mm}`;
  }

  const dd = date.getDate().toString().padStart(2, "0");
  const mm = (date.getMonth() + 1).toString().padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
};

/**
 * Left panel: header, "New Chat" and "Logout" buttons, and the chat list.
 * The list is sorted by the last message time (newest first).
 */
export const ChatList = () => {
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);

  const chats = useChatStore((s) => s.chats);
  const activeChat = useChatStore((s) => s.activeChat);
  const setActiveChat = useChatStore((s) => s.setActiveChat);
  const logout = useChatStore((s) => s.logout);

  // Sort chats by last message time (newest first)
  const chatList = Object.values(chats).sort((a, b) => {
    const aTime = a.lastMessageTime ?? 0;
    const bTime = b.lastMessageTime ?? 0;
    return bTime - aTime;
  });

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-800 border-r border-slate-700">
      {/* Header & Buttons */}
      <div className="px-4 py-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-white font-bold text-lg">Telegram Lite</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs text-slate-400 hover:text-red-400 transition"
            title="Log out of account"
          >
            Logout
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsNewChatOpen(true)}
          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition"
        >
          New Chat
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chatList.length === 0 ? (
          <div className="flex items-center justify-center h-full px-6">
            <div className="text-center">
              <p className="text-slate-400 text-sm mb-1">No chats yet</p>
              <p className="text-slate-500 text-xs">
                Click "New Chat" to start
              </p>
            </div>
          </div>
        ) : (
          <ul>
            {chatList.map((chat) => {
              const isActive = chat.peerId === activeChat;
              return (
                <li key={chat.peerId}>
                  <button
                    type="button"
                    onClick={() => setActiveChat(chat.peerId)}
                    className={`w-full text-left px-4 py-3 border-b border-slate-700/50 transition ${
                      isActive ? "bg-slate-700" : "hover:bg-slate-700/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-sm font-medium truncate">
                        {chat.displayName}
                      </span>
                      {chat.lastMessageTime && (
                        <span className="text-slate-500 text-[10px] ml-2 shrink-0">
                          {formatPreviewTime(chat.lastMessageTime)}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-400 text-xs truncate">
                      {chat.lastMessage ?? "No messages"}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-700/50 text-center bg-slate-800/50">
        <p className="text-[10px] text-slate-500">
          Powered by{" "}
          <a
            href="https://kemalcase.com.tr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-emerald-400 transition-colors font-medium"
          >
            KemalCase
          </a>
        </p>
      </div>

      {/* New Chat Modal */}
      <NewChatModal
        isOpen={isNewChatOpen}
        onClose={() => setIsNewChatOpen(false)}
      />
    </div>
  );
};
