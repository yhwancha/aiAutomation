
import { ContentPreferences, UserProfile } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const submitForArticle = async (
  profile: UserProfile,
  preferences: ContentPreferences
): Promise<string> => {
  try {
    const response = await fetch(`${API_BASE_URL}/submissions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, preferences }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || `Request failed with ${response.status}`);
    }

    const data = (await response.json()) as { article: string };
    return data.article;
  } catch (error) {
    console.error("Backend Error:", error);
    return "An error occurred while requesting the article. Please try again.";
  }
};
