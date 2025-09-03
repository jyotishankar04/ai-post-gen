import { AuthCard } from "@/components/custom/AuthCard";
import { OAuthButtons } from "@/components/custom/OAuthButtons";

export function SignupPage() {
    return (
            <AuthCard
                title="Create Your Account"
                description="Get started with your favorite provider"
                footerText="Already have an account?"
                footerLinkText="Sign in"
                footerLinkTo="/auth/login"
            >
                <OAuthButtons />
            </AuthCard>
    );
}

export default SignupPage;