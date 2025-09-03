import { Button } from "@/components/ui/button"
import { Calendar as CalendarComp } from "@/components/ui/calendar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { Calendar } from "lucide-react"

export const ScheduleManager: React.FC<{
    date: Date | undefined
    time: string
    onDateChange: (date: Date | undefined) => void
    onTimeChange: (time: string) => void
    onSchedule: () => void
}> = ({ date, time, onDateChange, onTimeChange, onSchedule }) => (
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
                <CalendarComp mode="single" selected={date} onSelect={onDateChange} initialFocus />
            </PopoverContent>
        </Popover>
        <Input type="time" value={time} onChange={(e) => onTimeChange(e.target.value)} className="h-8" />
        <Button size="sm" className="w-full" onClick={onSchedule}>
            Schedule
        </Button>
    </div>
)