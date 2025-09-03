import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Copy, MessageSquareText, Palette, Plus, X } from "lucide-react"

export const ContentTab: React.FC<{
    content: string
    onContentChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
    onCopyContent: () => void
    onAddMedia: () => void
    onToggleAIInput: () => void
    onPublish: () => void
    showAIInput: boolean
    aiPrompt: string
    onAIPromptChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    onAIGenerate: () => void
    isGeneratingAIContent: boolean
}> = ({
    content,
    onContentChange,
    onCopyContent,
    onAddMedia,
    onToggleAIInput,
    onPublish,
    showAIInput,
    aiPrompt,
    onAIPromptChange,
    onAIGenerate,
    isGeneratingAIContent
}) => {
        return (
            <TabsContent value="content" className="space-y-4">
                <Textarea
                    value={content}
                    onChange={onContentChange}
                    className="min-h-[300px]"
                    placeholder="Write or edit your content here..."
                />
                <div className="flex justify-between items-center mt-4">
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={onCopyContent}>
                            <Copy className="w-4 h-4 mr-2" />
                            Copy
                        </Button>
                        <Button variant="outline" size="sm" onClick={onAddMedia}>
                            <Plus className="w-4 h-4 mr-2" />
                            Add Media
                        </Button>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={onToggleAIInput}>
                            <MessageSquareText className="w-4 h-4 mr-2" />
                            AI Generate
                        </Button>
                        <Button size="sm" onClick={onPublish}>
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
                            onChange={onAIPromptChange}
                            className="flex-grow"
                            disabled={isGeneratingAIContent}
                        />
                        <Button onClick={onAIGenerate} disabled={isGeneratingAIContent}>
                            {isGeneratingAIContent ? "Generating..." : "Generate"}
                        </Button>
                    </div>
                )}
            </TabsContent>
        )
    }



export const VisualTab: React.FC<{
    images: string[]
    onAddMedia: () => void
    onRemoveImage: (index: number) => void
}> = ({ images, onAddMedia, onRemoveImage }) => (
    <TabsContent value="visual">
        <div className="border rounded-lg p-4 min-h-[300px] flex items-center justify-center">
            {images.length > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                    {images.map((img, index) => (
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
                                onClick={() => onRemoveImage(index)}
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
                    <Button variant="outline" size="sm" onClick={onAddMedia}>
                        <Plus className="w-4 h-4 mr-2" />
                        Upload Images
                    </Button>
                </div>
            )}
        </div>
    </TabsContent>
)

export const PreviewTab: React.FC<{
    content: string
    images: string[]
}> = ({ content, images }) => (
    <TabsContent value="preview">
        <div className="border rounded-lg p-6 min-h-[300px]">
            <div className="prose dark:prose-invert max-w-none">
                <h3 className="text-lg font-medium mb-4">Content Preview</h3>
                <p className="whitespace-pre-line">{content}</p>
                {images.length > 0 && (
                    <div className="mt-4 grid grid-cols-2 gap-2">
                        {images.map((img, index) => (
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
)
