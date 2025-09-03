import { Button } from "@/components/ui/button"
import { Languages, Smile } from "lucide-react"

const DUMMY_TONES = [
    { id: "professional", label: "Professional", icon: Languages },
    { id: "casual", label: "Casual", icon: Smile },
    { id: "friendly", label: "Friendly", icon: Smile },
    { id: "humorous", label: "Humorous", icon: Smile },
]



export const ToneSelector: React.FC<{
    currentTone: string
    onToneChange: (tone: string) => void
}> = ({ currentTone, onToneChange }) => (
    <div>
        <h3 className="font-medium mb-2">Content Tone</h3>
        <div className="grid grid-cols-2 gap-2">
            {DUMMY_TONES.map((tone) => (
                <Button
                    key={tone.id}
                    variant={currentTone === tone.id ? "default" : "outline"}
                    size="sm"
                    className="h-auto py-2 flex-col gap-1"
                    onClick={() => onToneChange(tone.id)}
                >
                    <tone.icon className="w-4 h-4" />
                    <span className="text-xs">{tone.label}</span>
                </Button>
            ))}
        </div>
    </div>
)
