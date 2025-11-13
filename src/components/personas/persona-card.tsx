import { Persona } from '@/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface PersonaCardProps {
  persona: Persona
  onSelect: () => void
  selected?: boolean
}

export function PersonaCard({ persona, onSelect, selected }: PersonaCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-colors hover:bg-accent ${
        selected ? 'ring-2 ring-primary' : ''
      }`}
      onClick={onSelect}
    >
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            {persona.avatarUrl && <AvatarImage src={persona.avatarUrl} />}
            <AvatarFallback>{persona.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-base">{persona.name}</CardTitle>
            <CardDescription className="text-xs">{persona.role}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <p className="text-xs text-muted-foreground mb-2">{persona.personality}</p>
        <div className="flex flex-wrap gap-1">
          {persona.capabilities.slice(0, 3).map((capability) => (
            <span
              key={capability}
              className="text-xs bg-secondary px-2 py-0.5 rounded-full"
            >
              {capability}
            </span>
          ))}
          {persona.capabilities.length > 3 && (
            <span className="text-xs text-muted-foreground px-2 py-0.5">
              +{persona.capabilities.length - 3} more
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
