"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { TTemplate } from "@/types/posts"

interface FormStepProps {
    template: TTemplate
    formData: Record<string, string>
    onFieldChange: (fieldId: string, value: string) => void
}

export function FormStep({ template, formData, onFieldChange }: FormStepProps) {
    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h2 className="text-2xl font-semibold mb-2">Fill in the Details</h2>
                <p className="text-muted-foreground">
                    Provide the information needed for your {template.title.toLowerCase()}.
                </p>
            </div>
            <div className="space-y-6">
                {template.templateFields.map((field) => (
                    <div key={field.id} className="space-y-2">
                        <Label htmlFor={field.id} className="text-sm font-medium">
                            {field.label}
                            {field.isRequired && <span className="text-red-500 ml-1">*</span>}
                        </Label>
                        {field.type === "text" && (
                            <Input
                                id={field.id}
                                placeholder={field.placeholder || field.label}
                                value={formData[field.label] || ""}
                                onChange={(e) => onFieldChange(field.label, e.target.value)}
                                required={field.isRequired}
                            />
                        )}
                        {field.type === "textarea" && (
                            <Textarea
                                id={field.id}
                                placeholder={field.placeholder || field.label}
                                value={formData[field.label] || ""}
                                onChange={(e) => onFieldChange(field.label, e.target.value)}
                                required={field.isRequired}
                                rows={4}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}