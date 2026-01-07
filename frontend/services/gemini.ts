
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Correctly initialize with the apiKey named parameter and directly use process.env.API_KEY
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async analyzeAlert(alert: any) {
    try {
      const response = await this.ai.models.generateContent({
        // Use gemini-3-pro-preview for complex security analysis and reasoning
        model: 'gemini-3-pro-preview',
        contents: `Analyze this XDR security alert and provide remediation steps:
        Title: ${alert.title}
        Agent ID: ${alert.agent_id}
        Source IP: ${alert.source_ip}
        Rule ID: ${alert.rule_id}
        Detected At: ${alert.created_at}
        Description: ${alert.description || 'No description provided'}
        Severity: ${alert.severity}`,
        config: {
          temperature: 0.2,
          topP: 0.8,
        },
      });
      return response.text;
    } catch (error) {
      console.error("Gemini analysis failed", error);
      return "Unable to generate AI insights at this moment.";
    }
  }

  async suggestQuery(intent: string) {
    try {
      const response = await this.ai.models.generateContent({
        // Use gemini-3-pro-preview for generating technical queries (coding task)
        model: 'gemini-3-pro-preview',
        contents: `Convert this natural language intent into a structured KQL or SQL security query: "${intent}"`,
        config: {
          temperature: 0.1,
        },
      });
      return response.text;
    } catch (error) {
      return "Query generation failed.";
    }
  }
}

export const gemini = new GeminiService();
