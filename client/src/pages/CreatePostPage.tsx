"use client"

import { useState, useMemo, useEffect } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { PostCreatorHeader } from "@/components/custom/create/Header"
import { StepIndicator } from "@/components/custom/create/AppIndicator"
import { PersonaStep } from "@/components/custom/create/PersonaSteps"
import { PlatformStep } from "@/components/custom/create/PlatformSteps"
import { TemplateStep } from "@/components/custom/create/TemplateSteps"
import { FormStep } from "@/components/custom/create/FormSteps"
import { Navigation } from "@/components/custom/create/Navigation"
import { Loader } from "@/components/custom/Loader"
import { platforms } from "@/components/custom/create/data"
import type { Step } from "@/components/custom/create/types"
import type { TPersona, TTemplate } from "@/types/posts"
import { useGeneratePostMutation, useGetPersonaQuery } from "@/lib/query"
import { useNavigate, useSearchParams } from "react-router-dom"
import DirectMode from "@/components/custom/create/DirectMode"

export default function PostCreator() {
    const router = useNavigate()
    const [searchParams] = useSearchParams()
    const generatePostMutation = useGeneratePostMutation()
    const [mode, setMode] = useState<"guided" | "direct">(searchParams.get("tab") as "guided" | "direct" || "guided")
    const [currentStep, setCurrentStep] = useState<Step>(searchParams.get("step") as Step || "persona")
    const [selectedPersona, setSelectedPersona] = useState<string | null>(searchParams.get("persona") ?? null)
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(searchParams.get("platforms")?.split(",") ?? [])
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(searchParams.get("template") ?? null)
    const [formData, setFormData] = useState<Record<string, string>>({})
    const [directPrompt, setDirectPrompt] = useState({ title: "", content: "" })
    const [isGenerating, setIsGenerating] = useState(false)

    const { data: personaResponse, isLoading: isLoadingPersonas, isError, error } = useGetPersonaQuery()

    // Update URL when state changes
    useEffect(() => {
        const params = new URLSearchParams()
        params.set("tab", mode)

        if (mode === "guided") {
            params.set("step", currentStep)
            if (selectedPersona) params.set("persona", selectedPersona)
            if (selectedPlatforms.length > 0) params.set("platforms", selectedPlatforms.join(","))
            if (selectedTemplate) params.set("template", selectedTemplate)
        }

        router(`/app/create?${params.toString()}`)
    }, [mode, currentStep, selectedPersona, selectedPlatforms, selectedTemplate, router])
    useEffect(() => {
        if (generatePostMutation.isSuccess) {
            router(`/app/create/${generatePostMutation.data?.data.postId}`)
        }
    },[generatePostMutation.isSuccess, router, generatePostMutation.data])

    const personas: TPersona[] = useMemo(
        () =>
            Array.isArray(personaResponse)
                ? personaResponse
                : personaResponse?.data || [],
        [personaResponse]
    )

    const filteredTemplates: TTemplate[] = useMemo(
        () =>
            selectedPersona
                ? personas.find(p => p.id === selectedPersona)?.templates || []
                : [],
        [selectedPersona, personas]
    )

    const selectedTemplateData = useMemo(
        () =>
            filteredTemplates.find(t => t.id === selectedTemplate) || null,
        [filteredTemplates, selectedTemplate]
    )

    const handlePlatformToggle = (platformId: string) => {
        setSelectedPlatforms(prev =>
            prev.includes(platformId)
                ? prev.filter(id => id !== platformId)
                : [...prev, platformId]
        )
    }

    const handleFieldChange = (fieldId: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [fieldId]: value,
        }))
    }
// {
//     "mode": "guided",
//     "tone": "professional",
//     "templateId": "template_123",
//     "persona": "persona_456",
//     "platform": "linkedin",
//     "inputs": {
//       "product_name": "AI Assistant",
//       "key_features": "Smart, efficient, user-friendly",
//       "target_audience": "Developers and businesses"
//     }
// }



    const handleGenerate = async () => {
        setIsGenerating(true)
        try {
            if (mode === "direct") {
                console.log("Generating from direct flow:", directPrompt)
                await generatePostMutation.mutateAsync({
                    platform:selectedPlatforms[0],
                    title:directPrompt.title,
                    description:directPrompt.content,
                    mode: mode,
                    tone: "neutral"
                })
            } else {
                console.log("Generating from guided flow:", formData)
                await generatePostMutation.mutateAsync({
                    templateId: selectedTemplate ?? undefined,
                    platform:selectedPlatforms[0],
                    mode: mode,
                    persona: selectedPersona ?? undefined,
                    inputs: formData,
                    tone: "neutral"
                })
            }
        } finally {
            setIsGenerating(false)
        }
    }

    const goBack = () => {
        const stepOrder: Step[] = ["persona", "platforms", "templates", "form"]
        const currentIndex = stepOrder.indexOf(currentStep)
        if (currentIndex > 0) setCurrentStep(stepOrder[currentIndex - 1])
    }

    const goForward = () => {
        if (currentStep === "persona" && selectedPersona) setCurrentStep("platforms")
        else if (currentStep === "platforms" && selectedPlatforms.length > 0) setCurrentStep("templates")
        else if (currentStep === "templates" && selectedTemplate) setCurrentStep("form")
    }

    const handleModeChange = (value: string) => {
        if (value === "guided" || value === "direct") {
            setMode(value)
            if (value === "guided") {
                setCurrentStep("persona")
            }
        }
    }

    if (isLoadingPersonas) {
        return (
            <div className="max-w-4xl mx-auto p-8 text-center">
                <Loader />
            </div>
        )
    }

    if (isError) {
        return (
            <div className="max-w-4xl mx-auto p-8 text-center text-red-500">
                <p>
                    Error loading personas:{" "}
                    {error instanceof Error ? error.message : "Unknown error"}
                </p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in p-4 md:p-8">
            <PostCreatorHeader />

            <Tabs value={mode} onValueChange={handleModeChange}>
                <TabsList className="grid grid-cols-2 w-full">
                    <TabsTrigger value="guided">Guided Mode</TabsTrigger>
                    <TabsTrigger value="direct">Direct Prompt Mode</TabsTrigger>
                </TabsList>

                {/* Guided Mode */}
                <TabsContent value="guided" className="space-y-8">
                    <StepIndicator currentStep={currentStep} />

                    {currentStep === "persona" && (
                        <PersonaStep
                            personas={personas}
                            selectedPersona={selectedPersona}
                            onPersonaSelect={setSelectedPersona}
                        />
                    )}

                    {currentStep === "platforms" && (
                        <PlatformStep
                            platforms={platforms}
                            selectedPlatforms={selectedPlatforms}
                            onPlatformToggle={handlePlatformToggle}
                        />
                    )}

                    {currentStep === "templates" && (
                        <TemplateStep
                            templates={filteredTemplates}
                            selectedTemplate={selectedTemplate}
                            onTemplateSelect={setSelectedTemplate}
                        />
                    )}

                    {currentStep === "form" && selectedTemplateData && (
                        <FormStep
                            template={selectedTemplateData}
                            formData={formData}
                            onFieldChange={handleFieldChange}
                        />
                    )}

                    <Navigation
                        currentStep={currentStep}
                        selectedPersona={selectedPersona}
                        selectedPlatforms={selectedPlatforms}
                        selectedTemplate={selectedTemplate}
                        isGenerating={isGenerating}
                        onBack={goBack}
                        onForward={goForward}
                        onGenerate={handleGenerate}
                    />
                </TabsContent>

                {/* Direct Prompt Mode */}
                <TabsContent value="direct">
                    <DirectMode
                        platforms={platforms}
                        selectedPlatforms={selectedPlatforms}
                        handlePlatformToggle={handlePlatformToggle}
                        directPrompt={directPrompt}
                        setDirectPrompt={setDirectPrompt}
                        handleGenerate={handleGenerate}
                        isGenerating={generatePostMutation.isPending}
                    />
                </TabsContent>
            </Tabs>
        </div>
    )
}