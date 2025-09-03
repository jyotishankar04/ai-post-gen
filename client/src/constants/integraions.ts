import type { SocialPlatform } from "@/types/integrations";
import {
    IconBrandLinkedin,
    IconBrandTwitter,
    IconBrandInstagram,
    IconBrandFacebook,
    IconBrandYoutube,
    IconGlobe,
} from "@tabler/icons-react";

export const socialPlatformsBase: Omit<SocialPlatform, "status">[] = [
    {
        id: "linkedin",
        name: "LinkedIn",
        icon: IconBrandLinkedin,
        description: "Share professional content and build your network",
        comingSoon: false,
        permissions: [
            { label: "Profile Access", description: "Read your basic profile information" },
            { label: "Posting Access", description: "Create and manage posts on your behalf" },
            { label: "Company Pages", description: "Access your company pages if you're an admin" },
        ],
        color: "text-blue-600",
        policyUrl: "https://www.linkedin.com/legal/privacy-policy",
    },
    {
        id: "twitter",
        name: "Twitter",
        icon: IconBrandTwitter,
        description: "Share your thoughts and ideas",
        comingSoon: true,
        permissions: [
            { label: "Tweet Access", description: "Post tweets on your behalf" },
            { label: "Follow Access", description: "Follow other users on your behalf" },
            { label: "Profile Access", description: "Read your basic profile information" },
        ],
        color: "text-blue-600",
        policyUrl: "https://twitter.com/en/privacy",
    },
    {
        id: "instagram",
        name: "Instagram",
        icon: IconBrandInstagram,
        description: "Share your photos and stories",
        comingSoon: true,
        permissions: [
            { label: "Post Access", description: "Post photos and stories on your behalf" },
            { label: "Profile Access", description: "Read your basic profile information" },
        ],
        color: "text-pink-600",
        policyUrl: "https://www.instagram.com/about/legal/privacy/",
    },
    {
        id: "facebook",
        name: "Facebook",
        icon: IconBrandFacebook,
        description: "Connect with friends and the world",
        comingSoon: true,
        permissions: [
            { label: "Post Access", description: "Post photos and stories on your behalf" },
            { label: "Profile Access", description: "Read your basic profile information" },
        ],
        color: "text-blue-600",
        policyUrl: "https://www.facebook.com/privacy/policy/",
    },
    {
        id: "youtube",
        name: "YouTube",
        icon: IconBrandYoutube,
        description: "Share your videos and content",
        comingSoon: true,
        permissions: [
            { label: "Post Access", description: "Post videos and content on your behalf" },
            { label: "Profile Access", description: "Read your basic profile information" },
        ],
        color: "text-red-600",
        policyUrl: "https://policies.google.com/privacy",
    },
    {
        id: "website",
        name: "Website",
        icon: IconGlobe,
        description: "Share your website and content",
        comingSoon: true,
        permissions: [
            { label: "Post Access", description: "Post videos and content on your behalf" },
            { label: "Profile Access", description: "Read your basic profile information" },
        ],
        color: "text-blue-600",
        policyUrl: "https://policies.google.com/privacy",
    },
];
