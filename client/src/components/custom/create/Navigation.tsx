"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, ChevronLeft } from "lucide-react" // Ensure lucide-react is installed
import { cn } from "@/lib/utils" // Import cn utility
import type { Step } from "./types" // Assuming Step type is defined here

interface NavigationProps {
    currentStep: Step // e.g., "persona" | "platforms" | "templates" | "form"
    selectedPersona: string | null
    selectedPlatforms: string[]
    selectedTemplate: string | null
    isGenerating: boolean
    onBack: () => void
    onForward: () => void
    onGenerate: () => void
}

export function Navigation({
    currentStep,
    selectedPersona,
    selectedPlatforms,
    selectedTemplate,
    isGenerating,
    onBack,
    onForward,
    onGenerate,
}: NavigationProps) {
    // Determine if the "Next" button should be enabled
    const canGoForward = () => {
        if (currentStep === "persona") return selectedPersona !== null
        if (currentStep === "platforms") return selectedPlatforms.length > 0
        if (currentStep === "templates") return selectedTemplate !== null
        // For "form" step, the forward button is replaced by "Generate"
        return true // This case shouldn't be reached for forward button
    }

    return (
        // Added pb-6 for bottom space, or adjust space-y-6 or parent container
        <div className="space-y-6 pb-6">
            {/* Back button */}
            {currentStep !== "persona" && (
                <Button
                    variant="ghost" // Use ghost variant for a subtle back button
                    onClick={onBack}
                    className="flex items-center gap-1 text-muted-foreground hover:text-foreground" // Use Shadcn colors
                >
                    <ChevronLeft className="w-4 h-4" /> {/* Slightly smaller icon for back button */}
                    Back
                </Button>
            )}

            {/* Continue/Generate Button */}
            <div className="flex justify-center pt-6">
                {currentStep !== "form" && ( // Consolidate "Continue" buttons
                    <Button onClick={onForward} disabled={!canGoForward()} className="flex items-center gap-2">
                        {currentStep === "persona" && "Continue to Platforms"}
                        {currentStep === "platforms" && "Continue to Templates"}
                        {currentStep === "templates" && "Continue to Form"}
                        <ArrowRight className="w-5 h-5" />
                    </Button>
                )}

                {currentStep === "form" && (
                    <Button
                        onClick={onGenerate}
                        disabled={isGenerating}
                        // Use Shadcn's success/destructive variant for special actions
                        // If you don't have a 'success' variant, you can use:
                        // className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white"
                        // Or define a 'success' variant in your button component.
                        // For now, let's keep it close to original while using default variant for proper contrast
                        className={cn(
                            "flex items-center gap-2",
                            // Apply custom green directly for a specific "Generate" look
                            "bg-emerald-600 hover:bg-emerald-700 text-white"
                        )}
                    >
                        {isGenerating ? "Generating..." : "Generate Content"}
                        <Sparkles className="w-5 h-5" />
                    </Button>
                )}
            </div>
        </div>
    )
}