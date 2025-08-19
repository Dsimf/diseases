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
  dateOfOnset: z.string().describe('The date when the symptoms started.'),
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
  prompt: `You are an expert epidemiologist responsible for detecting potential disease outbreaks.

  Analyze the following symptom reports to identify potential outbreak clusters based on location, symptoms, and severity.

  Symptom Reports:
  {{#each this}}
  - Location: {{location}}, Date of Onset: {{dateOfOnset}}, Symptoms: {{symptoms}}, Severity: {{severityLevel}}, Details: {{additionalDetails}}
  {{/each}}

  Identify any clusters of similar symptoms occurring in the same location within a reasonable timeframe.
  For each potential outbreak cluster, determine the risk level (low, moderate, high) based on the severity and number of cases.
  Provide a summary of each outbreak cluster, including the location, risk level, predominant symptoms, case count, and any additional relevant details.
  If there are no potential outbreak clusters, return an empty array.

  Ensure that the output adheres to the DetectOutbreakOutputSchema format.`,
});

const detectOutbreakFlow = ai.defineFlow(
  {
    name: 'detectOutbreakFlow',
    inputSchema: DetectOutbreakInputSchema,
    outputSchema: DetectOutbreakOutputSchema,
  },
  async input => {
    const {output} = await detectOutbreakPrompt(input);
    return output!;
  }
);
