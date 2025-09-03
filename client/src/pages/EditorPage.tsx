"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
    Calendar,
    Save,
    X,
    Linkedin,
    Instagram,
    Sparkles,
    Plus,
    Smile,
    Languages,
    ChevronDown,
    ChevronUp,
    Settings,
    Palette,
    Type,
    Copy,
    RefreshCcw,
    MessageSquareText,
    AlignCenter,
    Goal,
    Book,
    TvMinimal,
    Check,
    Loader2,
} from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComp } from "@/components/ui/calendar"
import { format } from "date-fns"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useGetPostByIdQuery, useRefineMutation } from "@/lib/query"
import { useNavigate, useParams } from "react-router-dom"
import { IconBallFootball, IconEmergencyBed } from "@tabler/icons-react"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

const DUMMY_PLATFORMS = [
    { id: "instagram", name: "Instagram", icon: Instagram, color: "text-pink-600" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-blue-600" },
    { id: "twitter", name: "Twitter/X", icon: X, color: "text-black dark:text-white" },
]
const DUMMY_TONES = [
    { id: "professional", label: "Professional", icon: Languages },
    { id: "casual", label: "Casual", icon: Smile },
    { id: "friendly", label: "Friendly", icon: Smile },
    { id: "neutral", label: "Neutral", icon: AlignCenter },
    { id: "inspirational", label: "Inspirational", icon: Goal },
    { id: "educational", label: "Educational", icon: Book },
    { id: "minimalist", label: "Minimalist", icon: TvMinimal },
    { id: "empathetic", label: "Empathetic", icon: Smile },
    { id: "playful", label: "Playful", icon: IconBallFootball },
    { id: "urgent", label: "Urgent", icon: IconEmergencyBed },
]

interface EditorOptions {
    images: string[]
    scheduleDate: Date | null
    platforms: {
        [key: string]: boolean
    }
    tone: string
    wordCount: number
}

export default function EditorPage() {
    const router = useNavigate()
    const { id: postId } = useParams<{ id: string }>()
    if (!postId) {
        router("/app/create")
    }

    const [content, setContent] = useState<string>(
        "Here's your AI-generated content for the how-to-guide template!\n\nThis is a sample post that would be generated based on your inputs. The actual AI would create more sophisticated and personalized content.",
    )
    const [options, setOptions] = useState<EditorOptions>({
        images: [],
        scheduleDate: null,
        platforms: {
            instagram: false,
            linkedin: false,
            twitter: false,
        },
        tone: "neutral",
        wordCount: 120,
    })
    const [date, setDate] = useState<Date | undefined>(new Date())
    const [time, setTime] = useState("09:00")
    const [activeTab, setActiveTab] = useState("content")
    const [showAdvanced, setShowAdvanced] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // States for AI functionality
    const [showAIInput, setShowAIInput] = useState(false)
    const [aiPrompt, setAiPrompt] = useState("")

    // States for Tags functionality
    const [currentTags, setCurrentTags] = useState<string>("")
    const [newTagInput, setNewTagInput] = useState("")
    const [copied, setCopied] = useState(false)
    const currentPostQuery = useGetPostByIdQuery(postId!)
    const refineMutation = useRefineMutation()
    useEffect(() => {
        if (currentPostQuery.data) {
            const postData = currentPostQuery.data.data
            setContent(postData.content)
            setCurrentTags(postData.meta.hashtags.join(", "))


            // Set tone from API response
            setOptions(prev => ({
                ...prev,
                tone: postData.meta.tone || "neutral",
                platforms: {
                    instagram: postData.platforms.includes("instagram"),
                    linkedin: postData.platforms.includes("linkedin"),
                    twitter: postData.platforms.includes("twitter"),
                },
                wordCount: postData.meta.wordCount
            }))
        }
    }, [currentPostQuery.data])
    useEffect(() => {
        if (refineMutation.isSuccess && refineMutation.data) {
            setContent(refineMutation.data.data.refinedText)
            setOptions(prev => ({
                ...prev,
                wordCount: refineMutation.data.data.meta.wordCount
            }))
        }
    }, [refineMutation.isSuccess, refineMutation.data])

    const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(e.target.value)
    }

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files)
            const imageUrls = files.map((file) => URL.createObjectURL(file))
            setOptions((prev) => ({ ...prev, images: [...prev.images, ...imageUrls] }))
        }
    }

    const removeImage = (index: number) => {
        setOptions((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }))
    }


    const handleSave = () => {
        console.log("Content saved:", content)
        console.log("Options saved:", options)
        console.log(
            "Tags saved:",
            currentTags.split(",").map((tag) => tag.trim()),
        )
        alert("Content saved successfully! Check console for details.")
    }

    const handlePublish = () => {
        console.log("Content published:", content)
        console.log("Options for publishing:", options)
        console.log(
            "Tags published:",
            currentTags.split(",").map((tag) => tag.trim()),
        )
        alert("Content published! Check console for details.")
    }

    const handleSchedule = () => {
        if (!date) return
        const [hours, minutes] = time.split(":")
        const scheduledDate = new Date(date)
        scheduledDate.setHours(Number.parseInt(hours, 10))
        scheduledDate.setMinutes(Number.parseInt(minutes, 10))
        setOptions((prev) => ({ ...prev, scheduleDate: scheduledDate }))
        console.log(`Scheduled for ${scheduledDate.toLocaleString()}`)
        alert(`Scheduled for ${scheduledDate.toLocaleString()}! Check console for details.`)
    }

    const regenerateContent = () => {
        setContent(
            "Here's your newly regenerated content with the current settings applied.\n\nThe AI has created fresh content based on your preferences.",
        )
        console.log("Content regenerated with current options:", options)
    }

    // Simulate AI content generation

    const handleAIGenerate = async () => {
        if (!aiPrompt.trim()) {
            alert("Please enter a prompt for AI generation.")
            return
        }

        console.log("AI generating content for prompt:", aiPrompt)
        console.log("Tone:", options.tone)
        // Simulate API call with a delay

        if (aiPrompt.trim()) {
            await refineMutation.mutateAsync({ text: content, userPropmt: aiPrompt, tone: options.tone, platform: 'linkedin', postId: postId! })
        } else {
            await refineMutation.mutateAsync({ text: content, tone: options.tone, platform: 'linkedin', wordCount: options.wordCount, postId: postId! })
        }

        setShowAIInput(false) // Hide input after generation
        setAiPrompt("") // Clear prompt
    }

    const handleAddTag = () => {
        const tagToAdd = newTagInput.trim()
        if (
            tagToAdd &&
            !currentTags
                .split(",")
                .map((t) => t.trim())
                .includes(tagToAdd)
        ) {
            setCurrentTags((prev) => (prev ? `${prev}, ${tagToAdd}` : tagToAdd))
            setNewTagInput("")
        }
    }

    const handleRemoveTag = (tagToRemove: string) => {
        setCurrentTags((prev) =>
            prev
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag !== tagToRemove)
                .join(", "),
        )
    }

    const tagsArray = currentTags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)

    return (
        <div className="w-full h-screen flex flex-col">

            <CardContent className="p-0 flex-1">
                <div className="grid grid-cols-1 lg:grid-cols-4 h-full">
                    {/* Left sidebar - Tools */}
                    <div className="lg:col-span-1  border-r p-4 space-y-6">
                        <div className="space-y-4 ">
                            <h3 className="font-medium mb-2 flex items-center justify-between">
                                <span>Platforms</span>
                                <Settings className="w-4 h-4 text-muted-foreground" />
                            </h3>
                            <div className="space-y-2">
                                {DUMMY_PLATFORMS.map((platform) => (
                                    <div key={platform.id} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <platform.icon className={`w-4 h-4 ${platform.color}`} />
                                            <span>{platform.name}</span>
                                        </div>
                                        <div className="flex items-center">
                                            {options.platforms[platform.id] ? (
                                                <Badge variant="secondary" className="mr-2">
                                                    Selected
                                                </Badge>
                                            ) : (
                                                <Badge variant="outline" className="mr-2">
                                                    Not Selected
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {currentPostQuery.data && (
                                <p className="text-xs text-muted-foreground mt-2">
                                    Platforms are set from the original post and cannot be changed.
                                </p>
                            )}
                        </div>
                        <Separator />
                        <div>
                            <h3 className="font-medium mb-2">Content Tone</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {DUMMY_TONES.map((tone) => (
                                    <Button
                                        key={tone.id}
                                        variant={options.tone === tone.id ? "default" : "outline"}
                                        size="sm"
                                        className="h-auto py-2 flex-col gap-1"
                                        disabled={refineMutation.isPending}
                                        onClick={async () => {
                                            setOptions((prev) => ({ ...prev, tone: tone.id }))
                                            await refineMutation.mutateAsync({ text: content, tone: tone.id, postId: postId! })
                                        }}
                                    >
                                        {refineMutation.isPending && tone.id === options.tone ? <Loader2 className="w-4 h-4 animate-spin" /> : <>
                                            <tone.icon className="w-4 h-4" />
                                            <span className="text-xs">{tone.label}</span>
                                        </>}
                                    </Button>
                                ))}
                            </div>
                            {currentPostQuery.data && (
                                <p className="text-xs text-muted-foreground mt-2">
                                    Original tone: {currentPostQuery.data.data.meta.tone}
                                </p>
                            )}
                        </div>
                        <Separator />
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-medium">Word Count</h3>
                                <span className="text-sm text-muted-foreground">{options.wordCount}</span>
                            </div>
                            <div>
                                <input
                                    type="range"
                                    min="50"
                                    max="500"
                                    value={options.wordCount}
                                    onChange={(e) => setOptions((prev) => ({ ...prev, wordCount: Number.parseInt(e.target.value) }))}
                                    className="w-full"
                                />
                                <Button
                                    onClick={async () => {
                                        await refineMutation.mutateAsync({ text: content, wordCount: currentPostQuery.data?.data.meta.wordCount, postId: postId! })
                                    }}
                                    className="w-full" disabled={options.wordCount == currentPostQuery.data?.data.meta.wordCount || refineMutation.isPending}>
                                    {
                                        refineMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Refine"
                                    }
                                </Button>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-between"
                            onClick={() => setShowAdvanced(!showAdvanced)}
                        >
                            <span>Advanced Options</span>
                            {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </Button>
                        {showAdvanced && (
                            <div className="space-y-4 pt-2">
                                <div>
                                    <Label className="mb-2 block">Tags</Label>
                                    <div className="flex flex-wrap gap-2 mb-2">
                                        {tagsArray.map((tag) => (
                                            <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                                                {tag}
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-4 w-4 p-0 text-muted-foreground hover:text-foreground"
                                                    onClick={() => handleRemoveTag(tag)}
                                                >
                                                    <X className="h-3 w-3" />
                                                </Button>
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="flex gap-2">
                                        <Input
                                            type="text"
                                            placeholder="Add new tag"
                                            value={newTagInput}
                                            onChange={(e) => setNewTagInput(e.target.value)}
                                            onKeyPress={(e) => {
                                                if (e.key === "Enter") {
                                                    handleAddTag()
                                                }
                                            }}
                                            className="h-8 flex-grow"
                                        />
                                        <Button variant="outline" size="sm" className="h-8 bg-transparent" onClick={handleAddTag}>
                                            <Plus className="w-3 h-3 mr-1" />
                                            Add
                                        </Button>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Schedule</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" size="sm" className="w-full bg-transparent">
                                                <Calendar className="w-4 h-4 mr-2" />
                                                {date ? format(date, "MMM dd") : "Pick date"}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <CalendarComp mode="single" selected={date} onSelect={setDate} initialFocus />
                                        </PopoverContent>
                                    </Popover>
                                    <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="h-8" />
                                    <Button size="sm" className="w-full" onClick={handleSchedule}>
                                        Schedule
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                    {/* Main content area */}
                    <div className="lg:col-span-3 p-6">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
                            <div className="flex items-center justify-between">
                                <TabsList className="grid grid-cols-3 w-full max-w-xs">
                                    <TabsTrigger value="content">
                                        <Type className="w-4 h-4 mr-2" />
                                        Content
                                    </TabsTrigger>
                                    <TabsTrigger value="visual">
                                        <Palette className="w-4 h-4 mr-2" />
                                        Visual
                                    </TabsTrigger>
                                    <TabsTrigger value="preview">
                                        <Sparkles className="w-4 h-4 mr-2" />
                                        Preview
                                    </TabsTrigger>
                                </TabsList>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={regenerateContent}>
                                        <RefreshCcw className="w-4 h-4 mr-2" />
                                        Regenerate
                                    </Button>
                                    <Button size="sm" onClick={handleSave}>
                                        <Save className="w-4 h-4 mr-2" />
                                        Save
                                    </Button>
                                </div>
                            </div>
                            <TabsContent value="content" className="space-y-4">
                                <Textarea
                                    value={content}
                                    onChange={handleTextChange}
                                    className="min-h-[300px]"
                                    placeholder="Write or edit your content here..."
                                />
                                <div className="flex justify-between items-center mt-4">
                                    <div className="flex gap-2">
                                        <Tooltip delayDuration={0}>
                                            <TooltipTrigger asChild>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="flex items-center gap-1"
                                                    onClick={() => {
                                                        navigator.clipboard.writeText(content).then(() => {
                                                            setCopied(true)
                                                            setTimeout(() => setCopied(false), 1000)
                                                        })
                                                    }}
                                                >
                                                    <Copy className="w-4 h-4 mr-1" />
                                                    {copied ? (
                                                        <Check className="w-4 h-4 ml-1" />
                                                    ) : (
                                                        <span>Copied</span>
                                                    )}
                                                </Button>
                                            </TooltipTrigger>
                                            {copied && (
                                                <TooltipContent side="top" align="center">
                                                    <span className="text-xs">Copied!</span>
                                                </TooltipContent>
                                            )}
                                        </Tooltip>
                                        {/* <input
                                            type="file"
                                            ref={fileInputRef}
                                            className="hidden"
                                            accept="image/*"
                                            multiple
                                            onChange={handleImageUpload}
                                        />
                                        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                            <Plus className="w-4 h-4 mr-2" />
                                            Add Media
                                        </Button> */}
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" onClick={() => setShowAIInput(!showAIInput)}>
                                            <MessageSquareText className="w-4 h-4 mr-2" />
                                            AI Generate
                                        </Button>
                                        <Button size="sm" onClick={handlePublish}>
                                            Publish
                                        </Button>
                                    </div>
                                </div>
                                {showAIInput && (
                                    <div className="flex gap-2 mt-4">
                                        <Input
                                            type="text"
                                            placeholder="Enter AI prompt (e.g., 'Write a blog post about remote work benefits')"
                                            value={aiPrompt}
                                            onChange={(e) => setAiPrompt(e.target.value)}
                                            className="flex-grow"
                                            disabled={refineMutation.isPending}
                                        />
                                        <Button onClick={handleAIGenerate} disabled={refineMutation.isPending}>
                                            {refineMutation.isPending ? "Generating..." : "Generate"}
                                        </Button>
                                    </div>
                                )}
                            </TabsContent>
                            <TabsContent value="visual">
                                {/* <div className="border rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                                    {options.images.length > 0 ? (
                                        <div className="grid grid-cols-2 gap-4">
                                            {options.images.map((img, index) => (
                                                <div key={index} className="relative group">
                                                    <img
                                                        src={img || "/placeholder.svg"}
                                                        alt={`Upload ${index}`}
                                                        className="h-40 w-full object-cover rounded"
                                                    />
                                                    <Button
                                                        variant="destructive"
                                                        size="icon"
                                                        className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={() => removeImage(index)}
                                                    >
                                                        <X className="w-3 h-3" />
                                                    </Button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center space-y-2">
                                            <Palette className="w-8 h-8 mx-auto text-muted-foreground" />
                                            <p className="text-muted-foreground">No media added yet</p>
                                            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
                                                <Plus className="w-4 h-4 mr-2" />
                                                Upload Images
                                            </Button>
                                        </div>
                                    )}
                                </div> */}
                                <div className="border rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                                    <h1>Under Construction</h1>
                                </div>
                            </TabsContent>
                            <TabsContent value="preview">
                                <div className="border rounded-lg p-6 min-h-[300px]">
                                    <div className="prose dark:prose-invert max-w-none">
                                        <h3 className="text-lg font-medium mb-4">Content Preview</h3>
                                        <p className="whitespace-pre-line">{content}</p>
                                        {tagsArray.length > 0 && (
                                            <div className="mt-4">
                                                <h4 className="text-sm font-medium mb-2">Tags:</h4>
                                                <div className="flex flex-wrap gap-1">
                                                    {tagsArray.map((tag) => (
                                                        <span key={tag} className="text-blue-600 dark:text-blue-400 text-sm">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                        {options.images.length > 0 && (
                                            <div className="mt-4 grid grid-cols-2 gap-2">
                                                {options.images.map((img, index) => (
                                                    <img
                                                        key={index}
                                                        src={img || "/placeholder.svg"}
                                                        alt={`Preview ${index}`}
                                                        className="rounded"
                                                    />
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </CardContent>
        </div>
    )
}