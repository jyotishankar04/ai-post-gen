import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface AuthCardProps {
    title: string;
    description: string;
    children: React.ReactNode;
    footerText: string;
    footerLinkText: string;
    footerLinkTo: string;
}

export function AuthCard({
    title,
    description,
    children,
    footerText,
    footerLinkText,
    footerLinkTo,
}: AuthCardProps) {
    return (
        <Card className="w-full max-w-sm shadow-lg">
            <CardHeader className="text-center space-y-2">
                <CardTitle className="text-2xl font-semibold text-primary">
                    {title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                    {description}
                </CardDescription>
            </CardHeader>

            <CardContent className="grid gap-6">
                {children}
            </CardContent>

            <CardFooter className="flex justify-center">
                <p className="text-sm text-muted-foreground">
                    {footerText}{" "}
                    <Link
                        to={footerLinkTo}
                        className="font-medium text-primary hover:underline transition-colors"
                    >
                        {footerLinkText}
                    </Link>
                </p>
            </CardFooter>
        </Card>
    );
}