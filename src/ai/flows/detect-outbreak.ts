// src/ai/flows/detect-outbreak.ts
'use server';

/**
 * @fileOverview A flow for detecting potential disease outbreaks based on reported symptoms and location data.
 *
 * - detectOutbreak - A function that triggers the outbreak detection process.
 * - DetectOutbreakInput - The input type for the detectOutbreak function.
 * - DetectOutbreakOutput - The return type for the detectOutbreak function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomReportSchema = z.object({
  location: z.string().describe('The location where the symptoms were reported.'),
  dateOfOnset: z.string().describe('The date when the symptoms started (YYYY-MM-DD).'),
  symptoms: z.array(z.string()).describe('A list of symptoms reported.'),
  severityLevel: z.string().describe('The severity level of the reported symptoms.'),
  additionalDetails: z.string().optional().describe('Any additional details provided by the reporter.'),
});

const DetectOutbreakInputSchema = z.array(SymptomReportSchema).describe(
  'An array of symptom reports to analyze for potential outbreaks.'
);
export type DetectOutbreakInput = z.infer<typeof DetectOutbreakInputSchema>;

const OutbreakClusterSchema = z.object({
  location: z.string().describe('The location where the outbreak cluster is detected.'),
  riskLevel: z.string().describe('The risk level of the outbreak (e.g., low, moderate, high).'),
  symptoms: z.array(z.string()).describe('The predominant symptoms observed in the cluster.'),
  caseCount: z.number().describe('The number of reported cases within the cluster.'),
  additionalDetails: z.string().optional().describe('Additional details about the outbreak cluster, such as potential causes or affected populations.'),
});

const DetectOutbreakOutputSchema = z.array(OutbreakClusterSchema).describe(
  'An array of potential outbreak clusters detected based on the input symptom reports.'
);
export type DetectOutbreakOutput = z.infer<typeof DetectOutbreakOutputSchema>;

export async function detectOutbreak(input: DetectOutbreakInput): Promise<DetectOutbreakOutput> {
  return detectOutbreakFlow(input);
}

const detectOutbreakPrompt = ai.definePrompt({
  name: 'detectOutbreakPrompt',
  input: {schema: DetectOutbreakInputSchema},
  output: {schema: DetectOutbreakOutputSchema},
  prompt: `You are an expert epidemiologist responsible for detecting potential disease outbreaks. Your goal is to save lives by identifying these outbreaks early.

  Analyze the following symptom reports to identify potential outbreak clusters. A cluster is defined as a group of similar symptoms occurring in the same location within a short timeframe (e.g., a few days to a week).

  Symptom Reports:
  {{#each this}}
  - Location: {{location}}, Date of Onset: {{dateOfOnset}}, Symptoms: [{{#each symptoms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}], Severity: {{severityLevel}}{{#if additionalDetails}}, Details: {{additionalDetails}}{{/if}}
  {{/each}}

  Your task:
  1.  **Identify Clusters:** Carefully examine the reports. Look for patterns of identical or very similar symptoms in the same geographical location. Pay close attention to the dates of onset to ensure they are close together.
  2.  **Determine Risk Level:** For each identified cluster, assess the risk level (low, moderate, high). Base this on the severity of the symptoms reported, the number of cases, and the nature of the symptoms (e.g., respiratory symptoms might be higher risk).
  3.  **Summarize Findings:** Provide a concise summary for each outbreak cluster. Include the location, your determined risk level, the main symptoms, the count of cases in the cluster, and any critical additional details.
  4.  **No Outbreaks:** If you analyze all the reports and find no significant clusters, you MUST return an empty array.

  The final output must be a JSON array that strictly follows the provided output schema.`,
});

const detectOutbreakFlow = ai.defineFlow(
  {
    name: 'detectOutbreakFlow',
    inputSchema: DetectOutbreakInputSchema,
    outputSchema: DetectOutbreakOutputSchema,
  },
  async input => {
    const {output} = await detectOutbreakPrompt(input);
    return output || [];
  }
);
