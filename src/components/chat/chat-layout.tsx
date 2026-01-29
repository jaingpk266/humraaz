"use client";

import type { User, Message } from "@/lib/data";
import { useState } from "react";
import { ChatList } from "./chat-list";
import { Chat } from "./chat";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface ChatLayoutProps {
  users: User[];
  messages: Message[];
  loggedInUser: User;
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

export function ChatLayout({
  users,
  messages,
  loggedInUser,
  setUsers,
  setMessages,
}: ChatLayoutProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(users.length > 0 ? users[0] : null);
  
  const handleSendMessage = (newMessageContent: string) => {
    if (!selectedUser) return;
    const newMessage: Message = {
      id: `msg${messages.length + 1}`,
      senderId: loggedInUser.id,
      receiverId: selectedUser.id,
      content: newMessageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "text",
      read: false,
    };
    setMessages([...messages, newMessage]);
  };

  const handleSearchSubmit = (username: string) => {
    if (!username) return;

    const existingUser = users.find(u => u.name.toLowerCase() === username.toLowerCase());
    if (existingUser) {
      setSelectedUser(existingUser);
      return;
    }
    
    if (username.toLowerCase() === loggedInUser.name.toLowerCase()) {
        // Can't add self
        return;
    }

    const genericAvatar = PlaceHolderImages.find(img => img.id === 'avatar-generic')?.imageUrl || '';
    const newUser: User = {
      id: username.toLowerCase(),
      name: username,
      avatar: genericAvatar,
    };
    setUsers(prevUsers => [newUser, ...prevUsers]);
    setSelectedUser(newUser);
  };


  return (
    <div className="z-10 w-full h-full flex">
      <div className="flex w-full h-full bg-card rounded-lg shadow-lg">
        <div
          className={cn(
            "w-full md:w-1/3 lg:w-1/4 h-full border-r",
            selectedUser ? "hidden md:flex" : "flex"
          )}
        >
          <ChatList
            users={users}
            selectedUser={selectedUser}
            onSelectUser={setSelectedUser}
            onSearchSubmit={handleSearchSubmit}
          />
        </div>
        <div
          className={cn(
            "w-full md:w-2/3 lg:w-3/4 h-full",
            selectedUser ? "flex" : "hidden md:flex"
          )}
        >
          {selectedUser ? (
            <Chat
              user={selectedUser}
              messages={messages.filter(
                (msg) =>
                  (msg.senderId === loggedInUser.id &&
                    msg.receiverId === selectedUser.id) ||
                  (msg.senderId === selectedUser.id &&
                    msg.receiverId === loggedInUser.id)
              )}
              loggedInUser={loggedInUser}
              onSendMessage={handleSendMessage}
              onBack={() => setSelectedUser(null)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-center">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  Welcome, {loggedInUser.name}!
                </h2>
                <p className="text-muted-foreground">
                  Select a chat or add a new user to start a conversation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
