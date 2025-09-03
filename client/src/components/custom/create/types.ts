import type React from "react"

export interface Persona {
    id: string
    title: string
    description: string
    icon: React.ComponentType<{ className?: string }>
    color: string
    templates: number
}

export interface Platform {
    id: string
    name: string
    limit: string
}

export interface FormField {
    id: string
    label: string
    type: "text" | "textarea" | "select"
    placeholder?: string
    options?: string[]
    required?: boolean
}

export interface Template {
    id: string
    title: string
    description: string
    example: string
    personaId: string
    fields: FormField[]
}

export type Step = "persona" | "platforms" | "templates" | "form"

export interface ContentData {
    id: string
    persona: string
    platforms: string[]
    template: string
    formData: Record<string, string>
    createdAt: string
}
