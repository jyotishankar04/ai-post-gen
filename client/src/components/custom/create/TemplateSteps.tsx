"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { TTemplate } from "@/types/posts"

interface TemplateStepProps {
    templates: TTemplate[]
    selectedTemplate: string | null
    onTemplateSelect: (templateId: string) => void
}

export function TemplateStep({
    templates,
    selectedTemplate,
    onTemplateSelect,
}: TemplateStepProps) {
    if (templates.length === 0) {
        return (
            <div className="text-center py-10 text-muted-foreground animate-fade-in">
                <p>No templates found for the selected persona.</p>
                <p className="text-sm">Please go back and select a different persona.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h2 className="text-2xl font-semibold mb-2">Choose a Template</h2>
                <p className="text-muted-foreground">
                    Select a template that matches your content goals.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {templates.map((template) => {
                    const isSelected = selectedTemplate === template.id
                    return (
                        <Card
                            key={template.id}
                            tabIndex={0} // Keyboard focus
                            role="button"
                            aria-pressed={isSelected}
                            className={cn(
                                "cursor-pointer transition-all duration-200 ease-in-out hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary",
                                isSelected &&
                                "ring-2 ring-primary shadow-md border-primary"
                            )}
                            onClick={() => onTemplateSelect(template.id)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault()
                                    onTemplateSelect(template.id)
                                }
                            }}
                        >
                            <CardHeader>
                                <CardTitle>{template.title}</CardTitle>
                                <CardDescription>
                                    {template.description}
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-muted p-4 rounded-lg border">
                                    <p className="text-sm text-muted-foreground italic mb-2">
                                        Example:
                                    </p>
                                    <p className="text-foreground">
                                        "{template.example}"
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
