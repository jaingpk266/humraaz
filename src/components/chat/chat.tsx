"use client";

import type { User as UserType, Message as MessageType } from "@/lib/data";
import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Mic,
  Paperclip,
  Phone,
  Send,
  Video,
  Play,
  Pause,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

interface ChatProps {
  user: UserType;
  messages: MessageType[];
  loggedInUser: { id: string; name: string; avatar: string; };
  onSendMessage: (content: string) => void;
  onBack: () => void;
}

const VoiceMessagePlayer = ({ content }: { content: string }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  // This is a mock player
  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8"
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
      </Button>
      <div className="w-32 h-1 bg-muted-foreground/30 rounded-full">
        <div className="w-1/3 h-full bg-primary rounded-full"></div>
      </div>
      <span className="text-xs text-muted-foreground">0:12</span>
    </div>
  );
};


export function Chat({ user, messages, loggedInUser, onSendMessage, onBack }: ChatProps) {
  const [inputValue, setInputValue] = useState("");
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to the bottom on new messages
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages]);


  const handleSend = () => {
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue("");
    }
  };

  const handleCall = () => {
    toast({
      title: "Calling...",
      description: `Starting a voice call with ${user.name}.`,
    });
  };
  
  const handleVideoCall = () => {
    toast({
      title: "Video Call...",
      description: `Starting a video call with ${user.name}.`,
    });
  };

  return (
    <div className="flex flex-col h-full w-full">
      <header className="flex items-center justify-between p-3 border-b bg-card">
        <div className="flex items-center gap-3">
          <Button onClick={onBack} variant="ghost" size="icon" className="md:hidden">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={handleCall}>
            <Phone className="h-5 w-5 text-accent" />
            <span className="sr-only">Voice Call</span>
          </Button>
          <Button variant="ghost" size="icon" onClick={handleVideoCall}>
            <Video className="h-5 w-5 text-accent" />
            <span className="sr-only">Video Call</span>
          </Button>
        </div>
      </header>

      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="flex flex-col gap-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-end gap-2 max-w-xs md:max-w-md",
                message.senderId === loggedInUser.id
                  ? "self-end"
                  : "self-start"
              )}
            >
              {message.senderId !== loggedInUser.id && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  "p-3 rounded-lg shadow-sm transition-all duration-300",
                  message.senderId === loggedInUser.id
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-background text-foreground rounded-bl-none",
                )}
              >
                {message.type === "text" && <p className="text-sm">{message.content}</p>}
                {message.type === "image" && (
                    <Image
                        src={message.content}
                        alt="Shared image"
                        width={300}
                        height={200}
                        data-ai-hint="landscape mountain"
                        className="rounded-md object-cover"
                    />
                )}
                 {message.type === "voice" && <VoiceMessagePlayer content={message.content} />}
                <p className="text-xs mt-1.5 opacity-70 text-right">
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <footer className="p-3 border-t bg-card">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Paperclip className="h-5 w-5" />
            <span className="sr-only">Attach file</span>
          </Button>
          <Input
            type="text"
            placeholder="Type a message..."
            className="flex-1"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
          />
          {inputValue ? (
            <Button size="icon" onClick={handleSend} className="bg-accent hover:bg-accent/90">
              <Send className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          ) : (
            <Button variant="ghost" size="icon">
              <Mic className="h-5 w-5" />
              <span className="sr-only">Record voice message</span>
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
