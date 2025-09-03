import { Save, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CardHeader, CardTitle } from "@/components/ui/card"

interface Props {
    onSave?: () => void
    onRegenerate?: () => void
}

export default function EditorHeader({ onSave, onRegenerate }: Props) {
    return (
        <CardHeader className="p-4 border-b">
            <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Content Editor</CardTitle>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={onRegenerate}>
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Regenerate
                    </Button>
                    <Button size="sm" onClick={onSave}>
                        <Save className="w-4 h-4 mr-2" />
                        Save
                    </Button>
                </div>
            </div>
        </CardHeader>
    )
}
