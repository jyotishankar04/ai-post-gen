import { Card, CardContent } from "@/components/ui/card"
import { PlatformStep } from "./PlatformSteps"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import type { Platform } from "./types"

interface DirectPrompt {
    platforms: Platform[]
    selectedPlatforms: string[]
    handlePlatformToggle: (platform: string) => void
    directPrompt: { title: string, content: string }
    setDirectPrompt: React.Dispatch<React.SetStateAction<{ title: string, content: string }>>
    handleGenerate: () => void
    isGenerating: boolean
}

const DirectMode: React.FC <DirectPrompt> = ({ platforms, selectedPlatforms, handlePlatformToggle, directPrompt, setDirectPrompt, handleGenerate, isGenerating }) => {
  return (
    <Card className="p-6 space-y-6 animate-slide-up">
                        <CardContent className="space-y-6">
                            {/* Platforms */}
                            <div>
                                <PlatformStep
                                    platforms={platforms}
                                    selectedPlatforms={selectedPlatforms}
                                    onPlatformToggle={handlePlatformToggle}
                                />
                            </div>

                            {/* Prompt Fields */}
                            <div className="space-y-4">
                                <Input
                                    placeholder="Enter post title..."
                                    value={directPrompt.title}
                                    onChange={e => setDirectPrompt(prev => ({ ...prev, title: e.target.value }))}
                                />
                                <Textarea
                                    placeholder="Write your content idea or prompt..."
                                    value={directPrompt.content}
                                    onChange={e => setDirectPrompt(prev => ({ ...prev, content: e.target.value }))}
                                />
                            </div>

                            <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
                                {isGenerating ? "Generating..." : "Generate Content"}
                            </Button>
                        </CardContent>
                    </Card>
  )
}

export default DirectMode