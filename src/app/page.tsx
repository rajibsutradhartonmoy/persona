'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/sidebar/sidebar'
import { ChatInterface } from '@/components/chat/chat-interface'
import { PersonaSelector } from '@/components/personas/persona-selector'
import { Persona, Conversation } from '@/types'

export default function Home() {
  const [personas, setPersonas] = useState<Persona[]>([])
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null)
  const [selectedConversationId, setSelectedConversationId] = useState<string>()
  const [loading, setLoading] = useState(true)

  // Load personas
  useEffect(() => {
    fetch('/api/personas')
      .then((res) => res.json())
      .then((data) => {
        setPersonas(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error loading personas:', error)
        setLoading(false)
      })
  }, [])

  // Load conversations
  useEffect(() => {
    fetch('/api/conversations')
      .then((res) => res.json())
      .then((data) => setConversations(data))
      .catch((error) => console.error('Error loading conversations:', error))
  }, [])

  const handlePersonaSelect = async (persona: Persona) => {
    setSelectedPersona(persona)
    // Create a new conversation
    try {
      const response = await fetch('/api/conversations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ personaId: persona.id }),
      })
      const newConversation = await response.json()
      setConversations([newConversation, ...conversations])
      setSelectedConversationId(newConversation.id)
    } catch (error) {
      console.error('Error creating conversation:', error)
    }
  }

  const handleNewChat = () => {
    setSelectedPersona(null)
    setSelectedConversationId(undefined)
  }

  const handleConversationSelect = async (id: string) => {
    setSelectedConversationId(id)
    try {
      const response = await fetch(`/api/conversations/${id}`)
      const conversation = await response.json()
      setSelectedPersona(conversation.persona)
    } catch (error) {
      console.error('Error loading conversation:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        conversations={conversations}
        selectedConversationId={selectedConversationId}
        onConversationSelect={handleConversationSelect}
        onNewChat={handleNewChat}
      />

      <div className="flex-1">
        {selectedPersona ? (
          <ChatInterface
            conversationId={selectedConversationId}
            persona={selectedPersona}
          />
        ) : (
          <PersonaSelector personas={personas} onSelect={handlePersonaSelect} />
        )}
      </div>
    </div>
  )
}
