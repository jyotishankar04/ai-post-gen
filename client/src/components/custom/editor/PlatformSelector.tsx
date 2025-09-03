import { Switch } from "@/components/ui/switch"
import {  Linkedin, Settings } from "lucide-react"
// Constants
const DUMMY_PLATFORMS = [
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, color: "text-blue-600" },
]

// Components
export const PlatformSelector: React.FC<{
    platforms: { [key: string]: boolean }
    onTogglePlatform: (platform: string) => void
}> = ({ platforms, onTogglePlatform }) => (
    <div>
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
                    <Switch
                        checked={platforms[platform.id]}
                        onCheckedChange={() => onTogglePlatform(platform.id)}
                    />
                </div>
            ))}
        </div>
    </div>
)