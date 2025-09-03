"use client"

import type { Platform } from "./types"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"
import { IconBrandLinkedin } from "@tabler/icons-react" // Tabler icon for LinkedIn

interface PlatformStepProps {
    platforms: Platform[]
    selectedPlatforms: string[]
    onPlatformToggle: (platformId: string) => void
}

export function PlatformStep({
    platforms,
    selectedPlatforms,
    onPlatformToggle,
}: PlatformStepProps) {
    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h2 className="text-2xl font-semibold mb-2">Choose Platforms</h2>
                <p className="text-muted-foreground">
                    Select one or more platforms where you want to publish your content.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {platforms.map((platform) => {
                    const isSelected = selectedPlatforms.includes(platform.id)

                    // Assign icon dynamically based on platform id/name
                    let IconComponent: React.ReactNode = null
                    if (platform.name.toLowerCase() === "linkedin") {
                        IconComponent = (
                            <IconBrandLinkedin
                                size={28}
                                className="text-[#0A66C2]" // LinkedIn brand color
                            />
                        )
                    }
                    // More platforms can be added here with icons

                    return (
                        <Card
                            key={platform.id}
                            tabIndex={0}
                            role="button"
                            aria-pressed={isSelected}
                            className={cn(
                                "cursor-pointer transition-all duration-200 ease-in-out hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary",
                                "flex items-center justify-between p-4 rounded-lg",
                                isSelected &&
                                "ring-2 ring-primary shadow-md border-primary"
                            )}
                            onClick={() => onPlatformToggle(platform.id)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault()
                                    onPlatformToggle(platform.id)
                                }
                            }}
                        >
                            <div className="flex items-center gap-3 flex-1 pr-4">
                                {IconComponent}
                                <div>
                                    <h3 className="font-semibold">{platform.name}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        {platform.limit}
                                    </p>
                                </div>
                            </div>
                            <div className="flex-shrink-0">
                                <Checkbox
                                    checked={isSelected}
                                    onClick={(e) => e.stopPropagation()}
                                    onCheckedChange={() =>
                                        onPlatformToggle(platform.id)
                                    }
                                    className={cn( 
                                        "w-5 h-5 rounded-md",
                                        isSelected && "border-primary"
                                    )}
                                >
                                    {isSelected && (
                                        <CheckIcon className="w-3 h-3 text-primary-foreground" />
                                    )}
                                </Checkbox>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
