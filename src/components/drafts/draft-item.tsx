import { Draft } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Mail, MessageSquare, Trash2 } from 'lucide-react'
import { format } from 'date-fns'

interface DraftItemProps {
  draft: Draft
  onDelete: (draftId: string) => void
  onCopy: (content: string) => void
}

export function DraftItem({ draft, onDelete, onCopy }: DraftItemProps) {
  const Icon = draft.type === 'email' ? Mail : MessageSquare

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-sm">{draft.subject || 'Draft'}</CardTitle>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => onCopy(draft.content)}
            >
              <Copy className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive"
              onClick={() => onDelete(draft.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
        <CardDescription className="text-xs">
          {format(new Date(draft.createdAt), 'MMM d, yyyy h:mm a')}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">{draft.content}</p>
      </CardContent>
    </Card>
  )
}
