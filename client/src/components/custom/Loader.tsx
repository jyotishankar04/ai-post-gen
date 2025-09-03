import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface LoaderProps {
    mainText?: string;
    messages?: string[];
}

export function Loader({
    mainText = "Processing your request...",
    messages = [
        "Initializing engine...",
        "Fetching resources...",
        "Optimizing data flow...",
        "Applying magic sauce...",
        "Finalizing response..."
    ] as const
}: Readonly<LoaderProps>) {
    const [currentMessage, setCurrentMessage] = useState(messages[0]);
    const [index, setIndex] = useState(0);
    const [fade, setFade] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setFade(false); // start fade out
            setTimeout(() => {
                setIndex((prev) => (prev + 1) % messages.length);
                setCurrentMessage(messages[(index + 1) % messages.length]);
                setFade(true); // fade back in
            }, 300);
        }, 2000);
        return () => clearInterval(interval);
    }, [messages, index]);

    return (
        <div className="flex flex-col items-center justify-center h-screen gap-3 text-center">
            {/* Main Loader Line */}
            <div className="flex items-center gap-3">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <h2 className="text-xl font-semibold">{mainText}</h2>
            </div>

            {/* Cycling messages under main line */}
            <p
                className={`text-sm text-muted-foreground transition-opacity duration-300 ${fade ? "opacity-100" : "opacity-0"
                    }`}
            >
                {currentMessage}
            </p>
        </div>
    );
}
