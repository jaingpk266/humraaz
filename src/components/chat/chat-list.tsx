"use client";

import type { User } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle } from "../ui/card";
import { ScrollArea } from "../ui/scroll-area";
import { users } from "@/lib/data";
import { Search } from "lucide-react";
import { Input } from "../ui/input";

interface ChatListProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
  loggedInUserId: string;
}

export function ChatList({
  users,
  selectedUser,
  onSelectUser,
  loggedInUserId
}: ChatListProps) {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="p-4 border-b">
        <h1 className="text-2xl font-bold text-primary">Humraaz</h1>
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search chats..." className="pl-10 bg-background" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-2 p-2">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => onSelectUser(user)}
              className={cn(
                "flex items-center gap-3 p-3 rounded-lg text-left transition-colors hover:bg-muted/50",
                selectedUser?.id === user.id && "bg-muted"
              )}
            >
              <Avatar className="h-12 w-12 border-2 border-primary/50">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold truncate">{user.name}</p>
                <p className="text-sm text-muted-foreground truncate">
                  {user.lastMessage}
                </p>
              </div>
              <span className="text-xs text-muted-foreground">
                {user.lastMessageTime}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
