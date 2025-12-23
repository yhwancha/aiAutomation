declare const AGE_RANGE: readonly ["under 13", "teen", "20s", "30s", "40+"];
declare const CONTENT_TYPE: readonly ["Trend", "Detail"];
declare const GOAL: readonly ["Inform", "Spark interest", "Persuade"];
declare const TONE: readonly ["Friendly", "Neutral", "Professional"];
declare const KNOWLEDGE: readonly ["Beginner", "Intermediate", "Advanced"];
export declare class ProfileDto {
    ageRange: (typeof AGE_RANGE)[number];
    country: string;
    interests: string[];
    description?: string;
}
export declare class PreferencesDto {
    topic: string;
    contentType: (typeof CONTENT_TYPE)[number];
    goal: (typeof GOAL)[number];
    tone: (typeof TONE)[number];
    knowledgeLevel: (typeof KNOWLEDGE)[number];
}
export declare class CreateSubmissionDto {
    profile: ProfileDto;
    preferences: PreferencesDto;
}
export {};
