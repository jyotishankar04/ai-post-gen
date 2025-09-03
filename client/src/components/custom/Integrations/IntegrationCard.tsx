import { motion } from "motion/react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { PermissionsList } from "./PermissionsList";
import { type SocialPlatform } from "@/types/integrations";
import { apiClient } from "@/lib/axios/apiClient";

interface SocialConnectionCardProps {
    platform: SocialPlatform;
    isExpanded: boolean;
    onRefetch: () => void;
    onToggleExpand: () => void;
}

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.3,
            ease: "easeOut",
        },
    },
    hover: {
        y: -5,
        transition: {
            duration: 0.2,
            ease: "easeInOut",
        },
    },
};

export function IntegrationsCard({
    platform,
    isExpanded,
    onRefetch,
    onToggleExpand,
}: SocialConnectionCardProps) {
    const Icon = platform.icon;

    const handleConnectionClick = async () => {
        if (platform.status === "connected") {
            try {
                await apiClient.delete(`/accounts/${platform.id}`);
                onRefetch();
            } catch (err) {
                console.error(err);
            }
        } else {
            // Redirect to backend OAuth start
            window.location.href = `${import.meta.env.VITE_API_BASE_URL}/accounts/connect/${platform.id}`;
        }
    };

    return (
        <motion.div variants={cardVariants as any} whileHover="hover" layout className="h-full">
            <Card className={`h-full ${platform.comingSoon ? "opacity-75" : ""}`}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <motion.div whileTap={{ scale: 0.95 }}>
                                <Icon className={`w-6 h-6 ${platform.color}`} />
                            </motion.div>
                            <div>
                                <CardTitle className="text-base">{platform.name}</CardTitle>
                                <CardDescription>{platform.description}</CardDescription>
                            </div>
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                            <Badge variant={platform.status === "connected" ? "default" : "outline"}>
                                {platform.status === "connected" ? "Connected" : "Disconnected"}
                            </Badge>
                            {platform.comingSoon && (
                                <Badge variant="secondary" className="text-xs">
                                    Coming Soon
                                </Badge>
                            )}
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="flex items-center justify-between">
                        <motion.div whileTap={{ scale: 0.95 }}>
                            <Button
                                variant={platform.status === "connected" ? "destructive" : "default"}
                                onClick={handleConnectionClick}
                                disabled={platform.comingSoon}
                            >
                                {platform.status === "connected" ? "Disconnect" : "Connect"}
                            </Button>
                        </motion.div>

                        {!platform.comingSoon && (
                            <motion.div whileTap={{ scale: 0.95 }}>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={onToggleExpand}
                                    className="text-gray-600"
                                >
                                    {isExpanded ? (
                                        <>
                                            Hide details <ChevronUp className="ml-2 h-4 w-4" />
                                        </>
                                    ) : (
                                        <>
                                            What we access <ChevronDown className="ml-2 h-4 w-4" />
                                        </>
                                    )}
                                </Button>
                            </motion.div>
                        )}
                    </div>

                    {!platform.comingSoon && <PermissionsList platform={platform} isExpanded={isExpanded} />}
                </CardContent>
            </Card>
        </motion.div>
    );
}
