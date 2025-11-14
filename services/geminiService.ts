
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        summary: {
            type: Type.STRING,
            description: "A concise, insightful summary of the key findings from the data, written in a professional tone."
        },
        keyMetrics: {
            type: Type.ARRAY,
            description: "An array of 4-6 key performance indicators (KPIs) derived from the data.",
            items: {
                type: Type.OBJECT,
                properties: {
                    label: { type: Type.STRING, description: "The name of the metric (e.g., 'Total Revenue')." },
                    value: { type: Type.STRING, description: "The value of the metric, formatted appropriately (e.g., '$1.2M')." },
                    change: { type: Type.STRING, description: "The percentage change from a previous period, if applicable (e.g., '+5.2%')." },
                    changeType: { type: Type.STRING, description: "Indicates if the change is 'positive' or 'negative'." }
                },
                required: ["label", "value"]
            }
        },
        charts: {
            type: Type.ARRAY,
            description: "An array of 3-4 chart objects to visualize the data.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "A clear title for the chart." },
                    type: { type: Type.STRING, description: "The type of chart: 'bar', 'line', or 'pie'." },
                    data: {
                        type: Type.ARRAY,
                        description: "Data for the chart. For pie charts, 'name' is the label and 'value' is the metric. For bar/line, 'name' is the x-axis label.",
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING },
                                value: { type: Type.NUMBER }
                            },
                            required: ["name", "value"]
                        }
                    },
                    dataKey: { type: Type.STRING, description: "The key in the data object that holds the numerical value (e.g. 'value')." },
                    categoryKey: { type: Type.STRING, description: "The key in the data object that holds the category name (e.g. 'name')." }
                },
                required: ["title", "type", "data", "dataKey"]
            }
        }
    },
    required: ["summary", "keyMetrics", "charts"]
};


export const analyzeDataWithGemini = async (fileContent: string): Promise<AnalysisResult> => {
    const prompt = `
        Act as an expert data analyst. I am providing you with business data below.
        Analyze this data thoroughly and generate a dashboard analysis in JSON format.
        
        Your analysis must include:
        1. A brief, insightful summary of the data's key takeaways.
        2. A list of 4 to 6 key performance metrics (KPIs).
        3. Data for 3 to 4 different charts to visualize the trends. The chart types should be a mix of 'bar', 'line', and 'pie' graphs, where appropriate for the data. For pie and bar charts, the main data key should be 'value'. For line charts, 'value' is also appropriate. The category key should be 'name'.
        
        Ensure the output strictly adheres to the provided JSON schema. Do not include any text or markdown formatting outside of the JSON object.

        Here is the data:
        ---
        ${fileContent}
        ---
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.2,
            }
        });

        const jsonString = response.text.trim();
        const result: AnalysisResult = JSON.parse(jsonString);

        // Basic validation
        if (!result.summary || !result.keyMetrics || !result.charts) {
            throw new Error("Invalid analysis format received from API.");
        }
        
        return result;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get analysis from Gemini. Please check the data format or try again.");
    }
};
