"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import { type SocialPlatform } from "@/types/integrations";

interface PermissionsListProps {
    platform: SocialPlatform;
    isExpanded: boolean;
}

export function PermissionsList({ platform, isExpanded }: PermissionsListProps) {
    return (
        <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
                height: isExpanded ? "auto" : 0,
                opacity: isExpanded ? 1 : 0,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
        >
            <div className="space-y-3 pt-3">
                <div className="border-t pt-3">
                    <h4 className="text-sm font-medium mb-2">Permissions:</h4>
                    <ul className="space-y-2">
                        {platform.permissions.map((permission, index) => (
                            <motion.li
                                key={index}
                                className="text-sm"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <strong>{permission.label}:</strong> {permission.description}
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: platform.permissions.length * 0.05 + 0.1 }}
                >
                    <Button variant="link" size="sm" className="px-0" asChild>
                        <a href={platform.policyUrl} target="_blank" rel="noopener noreferrer">
                            View {platform.name} privacy policy <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                    </Button>
                </motion.div>
            </div>
        </motion.div>
    );
}