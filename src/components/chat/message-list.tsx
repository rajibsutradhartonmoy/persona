'use client'

import { useEffect, useRef } from 'react'
import { Message as MessageComponent } from './message'
import { ScrollArea } from '@/components/ui/scroll-area'

interface MessageListProps {
  messages: Array<{
    role: 'user' | 'assistant'
    content: string
    createdAt?: Date
  }>
  personaName?: string
  personaAvatar?: string
  isLoading?: boolean
}

export function MessageList({
  messages,
  personaName,
  personaAvatar,
  isLoading,
}: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  return (
    <ScrollArea ref={scrollRef} className="flex-1 p-4">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
          <p className="text-lg font-medium mb-2">Start a conversation</p>
          <p className="text-sm">
            Send a message to {personaName || 'your AI assistant'} to get started
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map((message, index) => (
            <MessageComponent
              key={index}
              message={message}
              personaName={personaName}
              personaAvatar={personaAvatar}
            />
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
              </div>
            </div>
          )}
        </div>
      )}
    </ScrollArea>
  )
}
