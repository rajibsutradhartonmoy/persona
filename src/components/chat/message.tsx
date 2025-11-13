import { Message as MessageType } from '@/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { format } from 'date-fns'

interface MessageProps {
  message: {
    role: 'user' | 'assistant'
    content: string
    createdAt?: Date
  }
  personaName?: string
  personaAvatar?: string
}

export function Message({ message, personaName, personaAvatar }: MessageProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={cn(
        'flex gap-3 mb-4',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      <Avatar className="h-8 w-8 shrink-0">
        {!isUser && personaAvatar && <AvatarImage src={personaAvatar} />}
        <AvatarFallback className={cn(isUser ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
          {isUser ? 'You' : personaName?.charAt(0) || 'AI'}
        </AvatarFallback>
      </Avatar>

      <div
        className={cn(
          'flex flex-col gap-1 max-w-[80%]',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        <div
          className={cn(
            'rounded-lg px-4 py-2',
            isUser
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground'
          )}
        >
          <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        {message.createdAt && (
          <span className="text-xs text-muted-foreground px-2">
            {format(new Date(message.createdAt), 'h:mm a')}
          </span>
        )}
      </div>
    </div>
  )
}
