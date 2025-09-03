import type { AIResponse, Post, RefineResponse, TPersona } from "@/types/posts";
import { apiClient } from "./apiClient";

export const getPersonas =async (): Promise<{ data: TPersona[] }> => {
    const res = await apiClient.get<{ data: { data: TPersona[] } }>("/personas");
    return res.data.data;
};

export const generatePost =async (data:{
    templateId?: string;
    mode: "guided" | "direct";
    persona?: string;
    platform: string;
    title?: string;
    description?: string;
    inputs?: Record<string, string>;
    tone: string;
}): Promise<{ data: AIResponse }> => {
    console.log(data);
    const res = await apiClient.post<{ data: AIResponse }>("/ai/generate", data);
    return res.data;
};  


export const getPostById =async (id: string): Promise<{ data: Post }> => {
    const res = await apiClient.get<{ data: Post }>(`/posts/${id}`);
    return res.data;
};

export const refineTone =async ({text, tone, wordCount, platform, userPropmt, postId}:{text: string, tone?: string,wordCount?: number, platform?: string, userPropmt?: string,postId: string}): Promise<{ data: RefineResponse }> => {
    const res = await apiClient.post<{ data: RefineResponse }>(`/ai/refine/tone`, { tone, text, wordCount, platform, userPropmt, postId });
    return res.data;
};