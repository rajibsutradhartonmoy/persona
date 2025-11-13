'use client'

import { Persona } from '@/types'
import { PersonaCard } from './persona-card'
import { ScrollArea } from '@/components/ui/scroll-area'

interface PersonaSelectorProps {
  personas: Persona[]
  onSelect: (persona: Persona) => void
}

export function PersonaSelector({ personas, onSelect }: PersonaSelectorProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome to Persona Chat</h1>
          <p className="text-lg text-muted-foreground">
            Choose an AI persona to start chatting
          </p>
        </div>

        <ScrollArea className="max-h-[600px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {personas.map((persona) => (
              <PersonaCard
                key={persona.id}
                persona={persona}
                onSelect={() => onSelect(persona)}
              />
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
