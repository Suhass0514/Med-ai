import { ChatInterface } from '@/components/chat/chat-interface';
import { Logo } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center gap-3 p-4 border-b bg-card">
        <Logo className="w-8 h-8 text-primary" />
        <h1 className="text-xl font-bold text-foreground font-headline">
          MediQuery AI
        </h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
}
