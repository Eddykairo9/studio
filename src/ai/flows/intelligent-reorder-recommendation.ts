'use server';
/**
 * @fileOverview An AI agent that provides intelligent reorder recommendations for inventory management.
 *
 * - recommendReorder - A function that handles the reorder recommendation process.
 * - RecommendReorderInput - The input type for the recommendReorder function.
 * - RecommendReorderOutput - The return type for the recommendReorder function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SalesRecordSchema = z.object({
  date: z.string().describe('The date of the sale in YYYY-MM-DD format.'),
  quantitySold: z.number().int().min(0).describe('The quantity of the product sold on this date.'),
});

const RecommendReorderInputSchema = z.object({
  productId: z.string().describe('The unique identifier for the product.'),
  productName: z.string().describe('The name of the product.'),
  unit: z.string().describe('The unit of measurement for the product (e.g., "pieces", "kg").'),
  currentStockLevel: z.number().int().min(0).describe('The current quantity of the product in stock.'),
  reorderPoint: z.number().int().min(0).describe('The predefined reorder point for the product.'),
  supplierLeadTimeDays: z.number().int().min(0).describe('The number of days it takes for the supplier to deliver after an order is placed.'),
  salesHistory: z.array(SalesRecordSchema).describe('A chronological list of sales records for the product. Should contain at least 7 days of data for accurate average daily sales calculation.'),
  seasonalTrends: z.string().optional().describe('Optional: Any known seasonal trends or upcoming events affecting demand (e.g., "high demand in summer", "expected surge due to holiday").'),
});
export type RecommendReorderInput = z.infer<typeof RecommendReorderInputSchema>;

const RecommendReorderOutputSchema = z.object({
  suggestedReorderQuantity: z.number().int().min(0).describe('The recommended quantity to reorder.'),
  suggestedReorderDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The recommended date to place the reorder, in YYYY-MM-DD format. This date considers lead time and projected stock levels.'),
  reasoning: z.string().describe('A detailed explanation of the recommendation, including analysis of sales history, trends, current stock, and lead time.'),
});
export type RecommendReorderOutput = z.infer<typeof RecommendReorderOutputSchema>;

export async function recommendReorder(input: RecommendReorderInput): Promise<RecommendReorderOutput> {
  return intelligentReorderRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentReorderRecommendationPrompt',
  input: { schema: RecommendReorderInputSchema },
  output: { schema: RecommendReorderOutputSchema },
  prompt: `You are an expert inventory manager specializing in predictive analytics. Your task is to analyze product data and provide optimal reorder recommendations to prevent stockouts and minimize carrying costs.\n\nAnalyze the following information for product: "{{productName}}" (ID: {{{productId}}}), measured in "{{unit}}".\n\nCurrent Stock Level: {{{currentStockLevel}}} {{unit}}\nReorder Point: {{{reorderPoint}}} {{unit}}\nSupplier Lead Time: {{{supplierLeadTimeDays}}} days\n\nSales History (most recent first, if available):\n{{#each salesHistory}}\n- Date: {{{date}}}, Quantity Sold: {{{quantitySold}}} {{unit}}\n{{/each}}\n\n{{#if seasonalTrends}}\nSeasonal Trends/Events: {{{seasonalTrends}}}\n{{/if}}\n\nBased on the provided sales history, current stock level, reorder point, supplier lead time, and any seasonal trends, determine the optimal quantity to reorder and the ideal date to place this order.\n\nConsider the following steps for your analysis:\n1.  **Sales Velocity Calculation**: Calculate the average daily sales rate based on the provided sales history. If sales history is limited, make a reasonable estimation or state the limitation in your reasoning.\n2.  **Stockout Projection**: Project how many days the current stock will last given the calculated sales velocity.\n3.  **Reorder Point Analysis**: Determine if the current stock level is below or approaching the reorder point.\n4.  **Optimal Order Placement Date**: Calculate the \`suggestedReorderDate\` by projecting the current stock forward, identifying when it will likely hit the reorder point, and then subtracting the \`supplierLeadTimeDays\` from this projected reorder point date. This ensures the order is placed in time for the new stock to arrive just as it's needed. The date must be in YYYY-MM-DD format.\n5.  **Optimal Quantity Recommendation**: Recommend \`suggestedReorderQuantity\` to bring the stock up to an optimal level, considering lead time demand and safety stock, typically covering demand during the lead time plus some buffer.\n6.  **Reasoning**: Provide a detailed explanation (\`reasoning\`) for your recommendations, clearly referencing how you used the sales history, current stock, reorder point, lead time, and any seasonal trends.\n\nFormat your response as a JSON object strictly adhering to the output schema.\nIf there is insufficient sales history to make a precise recommendation, provide a recommendation based on available data and highlight the data limitation in your reasoning.\n`,
});

const intelligentReorderRecommendationFlow = ai.defineFlow(
  {
    name: 'intelligentReorderRecommendationFlow',
    inputSchema: RecommendReorderInputSchema,
    outputSchema: RecommendReorderOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
