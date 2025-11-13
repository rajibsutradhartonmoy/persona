'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { ConversationItem } from './conversation-item'
import { Conversation, Persona } from '@/types'
import { MessageSquarePlus, Search, User } from 'lucide-react'
import { UserButton } from '@clerk/nextjs'

interface SidebarProps {
  conversations: Conversation[]
  selectedConversationId?: string
  onConversationSelect: (id: string) => void
  onNewChat: () => void
}

export function Sidebar({
  conversations,
  selectedConversationId,
  onConversationSelect,
  onNewChat,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredConversations = conversations.filter((conv) =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-full w-80 border-r bg-background">
      {/* Header */}
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Persona Chat</h2>
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
        <Button onClick={onNewChat} className="w-full" size="sm">
          <MessageSquarePlus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Search */}
      <div className="p-4 pb-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1 px-2">
        {filteredConversations.length === 0 ? (
          <div className="text-center text-muted-foreground p-4">
            <p className="text-sm">
              {searchQuery
                ? 'No conversations found'
                : 'No conversations yet'}
            </p>
          </div>
        ) : (
          <div className="space-y-1 pb-4">
            {filteredConversations.map((conversation) => (
              <ConversationItem
                key={conversation.id}
                conversation={conversation}
                selected={conversation.id === selectedConversationId}
                onClick={() => onConversationSelect(conversation.id)}
              />
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
