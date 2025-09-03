"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { TPersona } from "@/types/posts"
import { IconBrush, IconCode, IconPhone } from "@tabler/icons-react"

interface PersonaStepProps {
    personas: TPersona[]
    selectedPersona: string | null
    onPersonaSelect: (personaId: string) => void
}

export function PersonaStep({ personas, selectedPersona, onPersonaSelect }: PersonaStepProps) {


    return (
        <div className="space-y-6  animate-slide-up"> {/* Added animate-slide-up for consistency */}
            <div>
                <h2 className="text-2xl font-semibold mb-2">Choose Your Persona</h2>
                <p className="text-muted-foreground">
                    Select the persona that best matches your content style and audience.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {personas.map((persona) => (
                    <Card
                        key={persona.id}
                        className={cn(
                            "cursor-pointer transition-all duration-200 ease-in-out hover:shadow-md",
                            "p-6", // Add back the padding lost from `div` to `Card`
                            selectedPersona === persona.id && "ring-2 ring-primary shadow-md border-primary"
                        )}
                        onClick={() => onPersonaSelect(persona.id)}
                    >
                        <CardContent className="p-0">
                            <div className="flex items-center justify-between mb-4">
                                <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center")}>
                                    {
                                        persona.title === "Developer" ? (
                                            <IconCode className="w-6 h-6 text-primary" />
                                        ) : persona.title === "Designer" ? (
                                            <IconBrush className="w-6 h-6 text-primary" />
                                        ) : (
                                            <IconPhone className="w-6 h-6 text-primary" />
                                        )
                                    }
                                </div>
                                <span className="px-3 py-1 rounded-full text-sm font-medium bg-secondary text-secondary-foreground">
                                    {persona._count.templates} templates
                                </span>
                            </div>
                            <h3 className="text-xl font-semibold mb-1">{persona.title}</h3>
                            <p className="text-muted-foreground">{persona.description}</p> {/* Shadcn's muted-foreground */}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}