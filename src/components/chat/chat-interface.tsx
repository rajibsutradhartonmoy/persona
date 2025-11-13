'use client'

import { useChat } from 'ai/react'
import { MessageList } from './message-list'
import { MessageInput } from './message-input'
import { Persona } from '@/types'

interface ChatInterfaceProps {
  conversationId?: string
  persona: Persona
}

export function ChatInterface({ conversationId, persona }: ChatInterfaceProps) {
  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput } =
    useChat({
      api: '/api/chat',
      body: {
        personaId: persona.id,
        conversationId,
      },
    })

  const handleSend = (message: string) => {
    setInput(message)
    // Trigger form submission
    setTimeout(() => {
      const form = document.querySelector('form')
      if (form) {
        form.dispatchEvent(
          new Event('submit', { cancelable: true, bubbles: true })
        )
      }
    }, 0)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="border-b bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl font-semibold">{persona.name}</h2>
          <p className="text-sm text-muted-foreground">{persona.role}</p>
        </div>
      </div>

      <MessageList
        messages={messages}
        personaName={persona.name}
        personaAvatar={persona.avatarUrl}
        isLoading={isLoading}
      />

      <form onSubmit={handleSubmit} className="hidden">
        <input type="text" value={input} onChange={handleInputChange} />
      </form>

      <MessageInput onSend={handleSend} disabled={isLoading} />
    </div>
  )
}
