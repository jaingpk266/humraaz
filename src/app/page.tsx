"use client";

import { useState, useEffect } from 'react';
import { ChatLayout } from "@/components/chat/chat-layout";
import { LoginForm } from "@/components/login-form";
import { users as initialUsers, messages as initialMessages, type User } from "@/lib/data";
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [messages, setMessages] = useState(initialMessages);

  useEffect(() => {
    const storedUser = localStorage.getItem("humraaz-user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setLoggedInUser(parsedUser);
      } catch (e) {
        localStorage.removeItem("humraaz-user");
      }
    }

    const storedUsers = localStorage.getItem("humraaz-users");
    if(storedUsers) {
      try {
        const parsedUsers = JSON.parse(storedUsers);
        setUsers(parsedUsers);
      } catch(e) {
        localStorage.removeItem("humraaz-users");
      }
    }
    
    const storedMessages = localStorage.getItem("humraaz-messages");
    if(storedMessages) {
        try {
            const parsedMessages = JSON.parse(storedMessages);
            setMessages(parsedMessages);
        } catch(e) {
            localStorage.removeItem("humraaz-messages");
        }
    }

  }, []);

  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem("humraaz-users", JSON.stringify(users));
    }
  }, [users, loggedInUser]);
  
  useEffect(() => {
    if (loggedInUser) {
      localStorage.setItem("humraaz-messages", JSON.stringify(messages));
    }
  }, [messages, loggedInUser]);


  const handleLogin = (username: string) => {
    const genericAvatar = PlaceHolderImages.find(img => img.id === 'avatar-generic')?.imageUrl || '';
    const newUser: User = { id: username.toLowerCase(), name: username, avatar: genericAvatar };
    localStorage.setItem("humraaz-user", JSON.stringify(newUser));
    setLoggedInUser(newUser);
  };

  if (!loggedInUser) {
    return (
        <main className="flex h-screen flex-col items-center justify-center bg-background">
            <LoginForm onLogin={handleLogin} />
        </main>
    );
  }

  // Filter out the logged-in user from the list of users to chat with
  const otherUsers = users.filter(u => u.id !== loggedInUser.id);

  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <ChatLayout
        users={otherUsers}
        messages={messages}
        setMessages={setMessages}
        loggedInUser={loggedInUser}
        setUsers={setUsers}
      />
    </main>
  );
}
