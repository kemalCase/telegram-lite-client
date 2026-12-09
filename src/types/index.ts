// Telegram peer type
export interface TelegramPeer {
  id: string; // Telegram user/chat ID (as string)
  displayName: string; // Display name (username or phone)
  username?: string; // @username (if available)
  phoneNumber?: string; // Phone number (if available)
}

// Single message structure
export interface Message {
  id: string; // Unique message ID
  peerId: string; // Which chat it belongs to
  text: string; // Message text
  timestamp: number; // Unix ms
  isOutgoing: boolean; // true → sent by us, false → received
}

// Chat metadata structure
export interface Chat {
  peerId: string; // Telegram user/chat ID
  displayName: string; // Display name
  lastMessage?: string; // Last message text for preview
  lastMessageTime?: number; // Timestamp for sorting previews
}

// Telegram authentication steps
export type AuthStep = "phone" | "code" | "password" | "authenticated";
