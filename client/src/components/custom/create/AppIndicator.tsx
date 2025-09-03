import type { Step } from "./types"
import { cn } from "@/lib/utils" // Import cn utility

interface StepIndicatorProps {
    currentStep: Step
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
    const steps = [
        { id: "persona", number: 1 },
        { id: "platforms", number: 2 },
        { id: "templates", number: 3 },
        { id: "form", number: 4 },
    ]

    const getStepStatus = (stepId: string) => {
        const stepIndex = steps.findIndex((s) => s.id === stepId)
        const currentIndex = steps.findIndex((s) => s.id === currentStep)

        // If step is completed or is the current step
        if (stepIndex <= currentIndex) {
            // Using bg-primary for active/completed steps, and text-primary-foreground for text color
            return "bg-primary text-primary-foreground"
        }
        // For inactive/future steps, use subtle background and foreground colors
        return "bg-muted text-muted-foreground"
    }

    const getConnectorStatus = (index: number) => {
        const currentIndex = steps.findIndex((s) => s.id === currentStep)
        // Connectors are active (primary) if they are before the current step
        return index < currentIndex ? "bg-primary" : "bg-muted" // Use bg-muted for inactive connectors
    }

    return (
        <div className="flex items-center justify-center mt-5 gap-4">
            {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                    <div
                        className={cn(
                            "flex items-center justify-center w-8 h-8 rounded-full font-semibold", // Added font-semibold
                            getStepStatus(step.id)
                        )}
                    >
                        {step.number}
                    </div>
                    {/* Connector line */}
                    {index < steps.length - 1 && (
                        // ml-4 for spacing remains, combine with connector status
                        <div className={cn("h-1 w-16 ml-4", getConnectorStatus(index))}></div>
                    )}
                </div>
            ))}
        </div>
    )
}