/* eslint-disable @typescript-eslint/no-explicit-any */
export type TFormField = {
    id: string
    label: string
    type: "text" | "textarea"
    placeholder?: string
    isRequired?: boolean
    sortOrder?: number,
    templateId?: string
    createdAt?: string
    updatedAt?: string
}

export type TTemplate = {
    id: string
    title: string
    description: string
    example: string
    personaId: string
    templateFields: TFormField[]
    platforms?: string[]
    createdAt?: string
    updatedAt?: string
}


export type TPersona = {
    title: string
    id: string
    description: string
    _count: {
        templates: string | number
    }
    templates?: TTemplate[]
    createdAt?: string
    updatedAt?: string
}


export interface AIResponse {
    generated_at: string;     // ISO date string
    version: string;          // e.g., "1.0"
    content: {
        platform: string;       // e.g., "linkedin"
        persona_name: string;   // e.g., "Developer"
        tone: string;           // e.g., "dev", "professional"
        title: string;
        post: string;           // The main text body
        variants: string[];     // e.g., ["JSON"]
        hashtags: string[];     // e.g., ["API", "Ecommerce"]
        cta: string;            // Call-to-action text
        link_placement: string; // e.g., "end"
        assets: {
            visual_ideas: string[];
            alt_text: string[];
        };
        structures: {
            thread: string[];
            carousel: string[];
        };
        assumptions: string[];
        compliance_notes: string;
        notes: string;
        questions: string[];
    };
    metadata: {
        processing_time_ms: number;
        model_used: string;   // e.g., "openai/gpt-oss-20b:free"
        platform: string;     // e.g., "linkedin"
    };
    postId: string;
}

export interface Post {
    id: string;                     // UUID
    title: string;                   // Title may be empty
    content: string;                 // Main post body
    personaId: string;               // FK → Persona
    templateId: string;              // FK → Template
    platforms: string[];             // e.g., ["linkedin"]

    meta: {
        cta: string;                   // Call-to-action
        tone: string;                  // e.g., "dev"
        notes: string;                 // guidelines
        assets: {
            alt_text: string[];
            visual_ideas: string[];
        };
        wordCount: number;
        hashtags: string[];
        variants: string[];            // e.g., ["JSON"]
        questions: string[];
        structures: {
            thread: string[];
            carousel: string[];
        };
        assumptions: string[];
        persona_name: string;          // e.g., "Developer"
        link_placement: string;        // e.g., "end"
        compliance_notes: string;      // compliance info
    };

    isDraft: boolean;
    isPublished: boolean;
    scheduledAt: string | null;      // ISO date or null
    publishedAt: string | null;      // ISO date or null
    createdAt: string;               // ISO date
    updatedAt: string;               // ISO date
    userId: string;                  // FK → User

    persona: {
        title: string;
    };

    template: {
        title: string;
    };
}


interface AIMeta {
    tokensUsed: number;
    model: string;
    durationMs: number;
    wordCount: number
}

export interface RefineResponse {
    refinedText: string;
    meta: AIMeta;
}