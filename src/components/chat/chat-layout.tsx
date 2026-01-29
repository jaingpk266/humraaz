"use client";

import type { User, Message } from "@/lib/data";
import { useState } from "react";
import { ChatList } from "./chat-list";
import { Chat } from "./chat";
import { cn } from "@/lib/utils";
import { users as allUsersData } from "@/lib/data";

interface ChatLayoutProps {
  users: User[];
  messages: Message[];
  loggedInUserId: string;
}

export function ChatLayout({
  users,
  messages: initialMessages,
  loggedInUserId,
}: ChatLayoutProps) {
  const [selectedUser, setSelectedUser] = useState<User | null>(users[0] || null);
  const [messages, setMessages] = useState(initialMessages);
  
  const loggedInUser = allUsersData.find(u => u.id === loggedInUserId) || { id: loggedInUserId, name: "You", avatar: "" };


  const handleSendMessage = (newMessageContent: string) => {
    if (!selectedUser) return;
    const newMessage: Message = {
      id: `msg${messages.length + 1}`,
      senderId: loggedInUserId,
      receiverId: selectedUser.id,
      content: newMessageContent,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: "text",
      read: false,
    };
    setMessages([...messages, newMessage]);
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
            loggedInUserId={loggedInUserId}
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
                  (msg.senderId === loggedInUserId &&
                    msg.receiverId === selectedUser.id) ||
                  (msg.senderId === selectedUser.id &&
                    msg.receiverId === loggedInUserId)
              )}
              loggedInUser={loggedInUser}
              onSendMessage={handleSendMessage}
              onBack={() => setSelectedUser(null)}
            />
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-center">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight">
                  Welcome to Humraaz Messenger
                </h2>
                <p className="text-muted-foreground">
                  Select a chat to start a conversation.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
