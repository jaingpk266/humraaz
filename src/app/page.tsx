import { ChatLayout } from "@/components/chat/chat-layout";
import { users, messages as allMessages } from "@/lib/data";

export default function Home() {
  const loggedInUserId = "user1"; // Assuming 'Ali' is the logged-in user

  return (
    <main className="flex h-screen flex-col items-center justify-center">
      <ChatLayout
        users={users}
        messages={allMessages}
        loggedInUserId={loggedInUserId}
      />
    </main>
  );
}
