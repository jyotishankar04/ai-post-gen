import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, X } from "lucide-react"
import { useState } from "react"

export const TagManager: React.FC<{
    tags: string
    onTagsChange: (tags: string) => void
}> = ({ tags, onTagsChange }) => {
    const [newTagInput, setNewTagInput] = useState("")

    const handleAddTag = () => {
        const tagToAdd = newTagInput.trim()
        if (
            tagToAdd &&
            !tags
                .split(",")
                .map((t) => t.trim())
                .includes(tagToAdd)
        ) {
            onTagsChange(tags ? `${tags}, ${tagToAdd}` : tagToAdd)
            setNewTagInput("")
        }
    }

    const handleRemoveTag = (tagToRemove: string) => {
        onTagsChange(
            tags
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => tag !== tagToRemove)
                .join(", ")
        )
    }

    const tagsArray = tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean)

    return (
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
    )
}