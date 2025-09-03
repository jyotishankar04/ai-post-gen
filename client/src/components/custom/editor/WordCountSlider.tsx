
export const WordCountSlider: React.FC<{
    wordCount: number
    onWordCountChange: (count: number) => void
}> = ({ wordCount, onWordCountChange }) => (
    <div>
        <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium">Word Count</h3>
            <span className="text-sm text-muted-foreground">{wordCount}</span>
        </div>
        <input
            type="range"
            min="50"
            max="500"
            value={wordCount}
            onChange={(e) => onWordCountChange(Number.parseInt(e.target.value))}
            className="w-full"
        />
    </div>
)