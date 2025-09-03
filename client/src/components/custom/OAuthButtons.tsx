// src/components/OAuthButtons.tsx
import { Button } from "@/components/ui/button";
// import { GitHubIcon } from "@/components/icons";
import { GoogleLogin } from '@react-oauth/google';
import { useGoogleAuth } from '@/hooks/useAuth';

export function OAuthButtons() {
    const { mutateAsync: googleAuth, isPending: isGooglePending } = useGoogleAuth();
    // const { mutateAsync: githubAuth, isPending: isGithubPending } = useGitHubAuth();

    return (
        <div className="grid grid-cols-1 gap-4">
            {/* <Button
                variant="outline"
                className="gap-2 cursor-pointer"
                onClick={async () => await githubAuth()}
            >
                <GitHubIcon />
                Continue with GitHub
            </Button> */}

            {
                isGooglePending ? <Button variant="outline" className="gap-2 w-full flex justify-center items-center cursor-pointer" disabled >
                    <span className="w-4 h-4 mr-2 animate-spin rounded-full border border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]">

                    </span>
                </Button> : <GoogleLogin
                    onSuccess={
                        async (credentialResponse) => {
                            if (credentialResponse.credential) {
                                console.log(credentialResponse);
                                googleAuth(credentialResponse.credential);
                            }
                        }}
                    onError={() => {
                        console.log('Google login failed');
                    }}
                    
                    useOneTap
                    theme="outline"
                    shape="pill"
                    text="continue_with"
                    logo_alignment="center"
                />
            }
        </div>
    );
}