import { cn } from "@/lib/utils";
import * as React from "react";

interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
    size?: "sm" | "md" | "lg";
    color?: "primary" | "white" | "muted";
}

 function LoadingSpinner({
    className,
    size = "md",
    color = "primary",
    ...props
}: LoadingSpinnerProps) {
    const sizeClasses = {
        sm: "h-4 w-4 border-2",
        md: "h-8 w-8 border-4",
        lg: "h-12 w-12 border-4",
    };

    const colorClasses = {
        primary: "border-primary border-t-transparent",
        white: "border-white border-t-transparent",
        muted: "border-muted-foreground border-t-transparent",
    };

    return (
        <div
            className={cn(
                "inline-block animate-spin rounded-full",
                sizeClasses[size],
                colorClasses[color],
                className
            )}
            role="status"
            {...props}
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}

export default LoadingSpinner