import { PlaceHolderImages } from "./placeholder-images";

export type User = {
  id: string;
  name: string;
  avatar: string;
  lastMessage?: string;
  lastMessageTime?: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  type: "text" | "image" | "video" | "voice";
  read: boolean;
};

const findImage = (id: string) =>
  PlaceHolderImages.find((img) => img.id === id)?.imageUrl || "";

export const users: User[] = [
  {
    id: "user2",
    name: "Fatima",
    avatar: findImage("avatar-fatima"),
    lastMessage: "Sure, sounds good!",
    lastMessageTime: "10:42 AM",
  },
  {
    id: "user3",
    name: "Ahmed",
    avatar: findImage("avatar-ahmed"),
    lastMessage: "Haha, that's hilarious!",
    lastMessageTime: "9:15 AM",
  },
  {
    id: "user4",
    name: "Zoya",
    avatar: findImage("avatar-zoya"),
    lastMessage: "See you tomorrow!",
    lastMessageTime: "Yesterday",
  },
];

export const messages: Message[] = [
    // These messages are between Ali and user2
  {
    id: "msg1",
    senderId: "Ali",
    receiverId: "user2",
    content: "Hey Fatima, how are you?",
    timestamp: "10:30 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg2",
    senderId: "user2",
    receiverId: "Ali",
    content: "Hi Ali! I'm good, thanks. How about you? Did you see that new design I shared?",
    timestamp: "10:31 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg3",
    senderId: "Ali",
    receiverId: "user2",
    content: "I'm doing well. And yes, I just saw it. It looks amazing! Great work.",
    timestamp: "10:35 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg4",
    senderId: "Ali",
    receiverId: "user2",
    content: findImage("chat-image-1"),
    timestamp: "10:36 AM",
    type: "image",
    read: true,
  },
  {
    id: "msg5",
    senderId: "user2",
    receiverId: "Ali",
    content: "Thanks! I was inspired by this view.",
    timestamp: "10:38 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg6",
    senderId: "user2",
    receiverId: "Ali",
    content: "Let's catch up over a call later today to discuss the details.",
    timestamp: "10:40 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg7",
    senderId: "Ali",
    receiverId: "user2",
    content: "Sure, sounds good!",
    timestamp: "10:42 AM",
    type: "text",
    read: false,
  },
  {
    id: "msg8",
    senderId: "Ali",
    receiverId: "user3",
    content: "Ahmed, are you free for a quick game tonight?",
    timestamp: "9:10 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg9",
    senderId: "user3",
    receiverId: "Ali",
    content: "Haha, that's hilarious!",
    timestamp: "9:15 AM",
    type: "text",
    read: true,
  },
  {
    id: "msg10",
    senderId: "user4",
    receiverId: "Ali",
    content: "Meeting confirmed for 11 AM.",
    timestamp: "Yesterday",
    type: "text",
    read: true,
  },
  {
    id: "msg11",
    senderId: "Ali",
    receiverId: "user4",
    content: "See you tomorrow!",
    timestamp: "Yesterday",
    type: "text",
    read: true,
  },
];
