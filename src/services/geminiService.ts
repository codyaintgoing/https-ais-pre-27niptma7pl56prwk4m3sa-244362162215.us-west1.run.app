import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is not defined");
}

const ai = new GoogleGenAI({ apiKey });

export async function getMarketingSuggestions(artistData: {
    name: string;
    genre: string;
    achievements: string;
    soundalikes: string;
}) {
    const prompt = `
        You are an expert music marketing consultant. Based on the following artist data, provide 3 actionable marketing outreach suggestions:
        
        Artist Name: ${artistData.name}
        Genre: ${artistData.genre}
        Key Achievements: ${artistData.achievements}
        Sound-alike Artists: ${artistData.soundalikes}
        
        Format the output as a JSON array of strings.
    `;

    try {
        const result = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: prompt,
        });
        const text = result.text;
        // Assume the response is a JSON string of a string array, or at least parse-able
        try {
            return JSON.parse(text || "[]");
        } catch {
            // Fallback if not valid JSON
            return text ? text.split('\n').filter(line => line.trim() !== '') : [];
        }
    } catch (error) {
        console.error("Error getting marketing suggestions:", error);
        throw error;
    }
}
