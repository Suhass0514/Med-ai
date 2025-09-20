'use client';

import { cn } from '@/lib/utils';
import type { Message } from './chat-interface';
import { User } from 'lucide-react';
import { BotAvatar } from '../icons';

export function ChatMessage({ message }: { message: Message }) {
  if (message.role === 'system') {
    return (
        <div className="text-center text-sm text-muted-foreground italic my-4">
            {message.content}
        </div>
    )
  }
  
  const isUser = message.role === 'user';

  return (
    <div
      className={cn(
        'flex items-start gap-3',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!isUser && <BotAvatar />}
      <div
        className={cn(
          'p-3 rounded-lg max-w-sm md:max-w-md lg:max-w-lg shadow-sm',
          isUser
            ? 'bg-primary text-primary-foreground'
            : 'bg-card text-card-foreground'
        )}
      >
        <div className="prose prose-sm text-inherit">{message.content}</div>
      </div>
      {isUser && (
        <div className="w-10 h-10 shrink-0 rounded-full bg-secondary flex items-center justify-center">
            <User className="w-5 h-5 text-secondary-foreground" />
        </div>
      )}
    </div>
  );
}
