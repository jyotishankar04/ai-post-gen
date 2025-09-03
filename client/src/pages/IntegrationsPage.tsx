"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { IntegrationsCard } from "@/components/custom/Integrations/IntegrationCard";
import { type ConnectionsState, type SocialPlatform } from "@/types/integrations";
import { socialPlatformsBase } from "@/constants/integraions";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/axios/apiClient";

export default function IntegrationsPage() {
  const [expandedPlatform, setExpandedPlatform] = useState<string | null>(null);

  // Fetch connected accounts from backend
  const { data: connectedAccounts, isLoading, refetch } = useQuery({
    queryKey: ["connectedAccounts"],
    queryFn: async () => {
      const res = await apiClient.get("/accounts");
      const state: ConnectionsState = {
        linkedin: false,
        twitter: false,
        instagram: false,
        threads: false,
        facebook: false,
        youtube: false,
      };
      res.data.data.forEach((acc: { platform: string }) => {
        state[acc.platform as keyof ConnectionsState] = true;
      });
      return state;
    },
  });

  const toggleExpand = (platformId: string) => {
    setExpandedPlatform(prev => (prev === platformId ? null : platformId));
  };

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  // Merge platform base info with actual connection status
  const mergedPlatforms: SocialPlatform[] = socialPlatformsBase.map(platform => ({
    ...platform,
    status: connectedAccounts?.[platform.id] ? "connected" : "disconnected",
  }));

  return (
    <div className="p-6 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Social Connections</h1>
            <p className="text-gray-600 mt-1">
              Connect your social media accounts to get started
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {mergedPlatforms.map(platform => (
          <IntegrationsCard
            key={platform.id}
            platform={platform}
            isExpanded={expandedPlatform === platform.id}
            onRefetch={refetch}
            onToggleExpand={() => toggleExpand(platform.id)}
          />
        ))}
      </motion.div>
    </div>
  );
}
