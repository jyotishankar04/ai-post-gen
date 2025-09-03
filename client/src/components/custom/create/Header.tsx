import { Sparkles } from "lucide-react"

export function PostCreatorHeader() {
    return (
        <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-primary">
                <Sparkles className="w-6 h-6" />
                <span className="text-sm font-medium">AI-Powered Content Creation</span>
            </div>
            <h1 className="text-4xl font-bold">Create Your Perfect Post</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Choose your persona and platforms, then let our AI craft engaging content tailored to your audience.
            </p>
        </div>
    )
}
