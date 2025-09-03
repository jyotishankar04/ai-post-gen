import { AuthCard } from "@/components/custom/AuthCard";
import { OAuthButtons } from "@/components/custom/OAuthButtons";
import { useAuthStore } from "@/store/auth.store";
import { useSessionCheck } from "@/hooks/useSessionCheck";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import  LoadingSpinner  from "@/components/custom/LoadingSpinner";

export function LoginPage() {
    const { isAuthenticated } = useAuthStore();
    const { isLoading } = useSessionCheck();
    const navigate = useNavigate();

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <LoadingSpinner className="w-12 h-12" />
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <AuthCard
                title="Welcome Back"
                description="Sign in with your preferred provider"
                footerText="Don't have an account?"
                footerLinkText="Sign up"
                footerLinkTo="/auth/signup"
            >
                <OAuthButtons />
            </AuthCard>
        </div>
    );
}

export default LoginPage;