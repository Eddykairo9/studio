'use server';
/**
 * @fileOverview An AI agent that summarizes various inventory reports and extracts key insights.
 *
 * - summarizeReport - A function that handles the report summarization process.
 * - AIReportSummarizationInput - The input type for the summarizeReport function.
 * - AIReportSummarizationOutput - The return type for the summarizeReport function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIReportSummarizationInputSchema = z.object({
  reportContent: z
    .string()
    .describe('The full content of the inventory report to be summarized.'),
  reportType: z
    .string()
    .describe('The type of report, e.g., "Sales Performance", "Product Movement", "Low Stock".'),
});
export type AIReportSummarizationInput = z.infer<typeof AIReportSummarizationInputSchema>;

const AIReportSummarizationOutputSchema = z.object({
  summary: z.string().describe('A concise natural language summary of the report.'),
  keyInsights: z
    .array(z.string())
    .describe('A list of key insights or actionable takeaways derived from the report.'),
});
export type AIReportSummarizationOutput = z.infer<typeof AIReportSummarizationOutputSchema>;

export async function summarizeReport(
  input: AIReportSummarizationInput
): Promise<AIReportSummarizationOutput> {
  return aiReportSummarizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiReportSummarizationPrompt',
  input: { schema: AIReportSummarizationInputSchema },
  output: { schema: AIReportSummarizationOutputSchema },
  prompt: `You are an expert business analyst and inventory manager.
Your task is to analyze the provided inventory report of type '{{{reportType}}}' and provide a concise summary along with key insights.

Report Type: {{{reportType}}}
Report Content: """
{{{reportContent}}}
"""

Based on the report content, provide:
1. A concise natural language summary that captures the main findings and overall status.
2. A list of key insights or actionable takeaways. These should highlight important trends, critical numbers, potential problems, or opportunities for improvement.

Ensure the summary is brief and the insights are clear and direct, suitable for an Admin to quickly grasp performance and make strategic decisions.
`,
});

const aiReportSummarizationFlow = ai.defineFlow(
  {
    name: 'aiReportSummarizationFlow',
    inputSchema: AIReportSummarizationInputSchema,
    outputSchema: AIReportSummarizationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to summarize report.');
    }
    return output;
  }
);
