export type SocialPlatform = {
    id: string;
    name: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    comingSoon: boolean;
    status: "connected" | "disconnected";
    permissions: {
        label: string;
        description: string;
    }[];
    color: string;
    policyUrl: string;
};

export type ConnectionsState = {
    linkedin: boolean;
    twitter: boolean;
    instagram: boolean;
    threads: boolean;
    facebook: boolean;
    youtube: boolean;
};