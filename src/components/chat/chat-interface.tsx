'use client';

import { useState, useRef, useEffect } from 'react';
import { useEnterSubmit } from '@/hooks/use-enter-submit';
import { cn } from '@/lib/utils';
import { getAdvice, getSymptomSuggestions } from '@/app/actions';
import { SYMPTOMS } from '@/lib/symptoms';
import { Bot, Send, User, Loader2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ChatMessage } from './chat-message';
import { SymptomSelector } from './symptom-selector';
import { EmergencyAlert } from './emergency-alert';
import { AdviceDisplay } from './advice-display';
import { useToast } from '@/hooks/use-toast';

export interface Message {
  id: string;
  role: 'user' | 'bot' | 'system';
  content: React.ReactNode;
}

const initialMessage: Message = {
  id: crypto.randomUUID(),
  role: 'bot',
  content: "Hello! I'm MediQuery AI. What symptoms are you experiencing today?",
};

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);

  const { formRef, onKeyDown } = useEnterSubmit();
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages]);

  const handleSymptomSelect = (symptomName: string) => {
    const symptomData = SYMPTOMS.find((s) => s.name === symptomName);
    if (symptomData?.isEmergency) {
      setShowEmergencyAlert(true);
    }
    setSelectedSymptoms((prev) =>
      prev.includes(symptomName)
        ? prev.filter((s) => s !== symptomName)
        : [...prev, symptomName]
    );
  };
  
  const resetChat = () => {
    setMessages([initialMessage]);
    setSelectedSymptoms([]);
    setShowEmergencyAlert(false);
    setIsLoading(false);
  };

  const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!input.trim() || isLoading || showEmergencyAlert) return;

    const userInput = input;
    setInput('');
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: userInput },
    ]);
    setIsLoading(true);

    const suggestions = await getSymptomSuggestions(userInput);
    setIsLoading(false);

    if (suggestions.length > 0) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'bot',
          content: (
            <SymptomSelector
              suggestions={suggestions}
              selectedSymptoms={selectedSymptoms}
              onSelect={handleSymptomSelect}
              onSubmit={handleGetAdvice}
            />
          ),
        },
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'bot',
          content:
            "I'm sorry, I couldn't identify a specific symptom from your description. Could you please try rephrasing it?",
        },
      ]);
    }
  };

  const handleGetAdvice = async () => {
    if (selectedSymptoms.length === 0) {
      toast({
        title: "No Symptoms Selected",
        description: "Please select at least one symptom to get advice.",
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: 'system',
        content: `Getting advice for: ${selectedSymptoms.join(', ')}`,
      },
    ]);

    const advice = await getAdvice(selectedSymptoms);
    setIsLoading(false);

    if (advice) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'bot',
          content: <AdviceDisplay advice={advice.advice} nextSteps={advice.nextSteps} medications={advice.medications} />,
        },
        {
          id: crypto.randomUUID(),
          role: 'bot',
          content: "Would you like to start a new chat?"
        }
      ]);
    } else {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'bot',
          content: "I'm sorry, I couldn't generate advice at this time. Please try again later.",
        },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {showEmergencyAlert && (
        <EmergencyAlert onReset={resetChat} />
      )}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && (
          <div className="flex justify-start items-center p-4">
             <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        )}
      </div>

      <div className="p-4 bg-card border-t">
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex items-end gap-2"
        >
          <Button type="button" variant="outline" size="icon" onClick={resetChat} className="shrink-0">
             <Plus className="h-4 w-4" />
             <span className="sr-only">New Chat</span>
          </Button>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type your symptoms here..."
            className="flex-1 resize-none max-h-40 min-h-[40px]"
            rows={1}
            disabled={isLoading || showEmergencyAlert}
            aria-label="Chat input"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim() || showEmergencyAlert} className="shrink-0">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
        <p className="text-xs text-center text-muted-foreground pt-2">
            MediQuery AI is for informational purposes only and does not constitute medical advice.
        </p>
      </div>
    </div>
  );
}
