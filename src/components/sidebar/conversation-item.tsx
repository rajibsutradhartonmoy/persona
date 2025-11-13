import { Conversation } from '@/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { formatDistanceToNow } from 'date-fns'
import { Pin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ConversationItemProps {
  conversation: Conversation & { persona?: any }
  selected?: boolean
  onClick: () => void
}

export function ConversationItem({
  conversation,
  selected,
  onClick,
}: ConversationItemProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-accent',
        selected && 'bg-accent'
      )}
      onClick={onClick}
    >
      <Avatar className="h-10 w-10 shrink-0">
        {conversation.persona?.avatarUrl && (
          <AvatarImage src={conversation.persona.avatarUrl} />
        )}
        <AvatarFallback>
          {conversation.persona?.name?.charAt(0) || 'C'}
        </AvatarFallback>
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium truncate">{conversation.title}</p>
          {conversation.isPinned && (
            <Pin className="h-3 w-3 text-muted-foreground shrink-0" />
          )}
        </div>
        <p className="text-xs text-muted-foreground truncate">
          {conversation.persona?.name} •{' '}
          {formatDistanceToNow(new Date(conversation.lastMessageAt), {
            addSuffix: true,
          })}
        </p>
      </div>
    </div>
  )
}
