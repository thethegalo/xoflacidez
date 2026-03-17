'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized routines to combat body flaccidity.
 * It includes dietary advice, targeted exercises, and massage techniques based on user goals and body characteristics.
 *
 * - generatePersonalizedFlaccidityRoutine - A function that handles the routine generation process.
 * - PersonalizedFlaccidityRoutineInput - The input type for the routine generation function.
 * - PersonalizedFlaccidityRoutineOutput - The return type for the routine generation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFlaccidityRoutineInputSchema = z.object({
  userGoals: z
    .string()
    .describe(
      'The user\'s specific goals for combating body flaccidity (e.g., "reduce arm flaccidity", "tighten abdominal skin", "improve skin elasticity").'
    ),
  bodyCharacteristics: z
    .string()
    .describe(
      'Detailed description of the user\'s body characteristics relevant to flaccidity (e.g., "35 years old, sedentary lifestyle, prone to dry skin", "recently lost significant weight", "post-pregnancy").'
    ),
});
export type PersonalizedFlaccidityRoutineInput = z.infer<
  typeof PersonalizedFlaccidityRoutineInputSchema
>;

const PersonalizedFlaccidityRoutineOutputSchema = z.object({
  dietaryAdvice: z
    .string()
    .describe(
      'Personalized dietary recommendations to help combat body flaccidity, focusing on skin elasticity and muscle tone.'
    ),
  targetedExercises: z
    .string()
    .describe(
      'Specific exercises targeting areas affected by flaccidity, including instructions or types of exercises.'
    ),
  massageTechniques: z
    .string()
    .describe(
      'Detailed massage techniques or types of massages recommended to improve circulation and skin firmness.'
    ),
  overallSummary: z
    .string()
    .describe('A brief overall summary and motivational message for the personalized routine.')
});
export type PersonalizedFlaccidityRoutineOutput = z.infer<
  typeof PersonalizedFlaccidityRoutineOutputSchema
>;

export async function generatePersonalizedFlaccidityRoutine(
  input: PersonalizedFlaccidityRoutineInput
): Promise<PersonalizedFlaccidityRoutineOutput> {
  return personalizedFlaccidityRoutineFlow(input);
}

const personalizedFlaccidityRoutinePrompt = ai.definePrompt({
  name: 'personalizedFlaccidityRoutinePrompt',
  input: {schema: PersonalizedFlaccidityRoutineInputSchema},
  output: {schema: PersonalizedFlaccidityRoutineOutputSchema},
  prompt: `You are an expert in fitness, nutrition, and dermatology, specializing in creating personalized routines to combat body flaccidity.
Your task is to generate a comprehensive routine that includes dietary advice, targeted exercises, and specific massage techniques.
Base your recommendations strictly on the user's provided goals and body characteristics.

User Goals: {{{userGoals}}}
Body Characteristics: {{{bodyCharacteristics}}}

Provide a detailed and actionable routine that addresses these points. Ensure the dietary advice focuses on skin elasticity and muscle tone, the exercises are targeted to relevant areas, and the massage techniques promote firmness and circulation.
`,
});

const personalizedFlaccidityRoutineFlow = ai.defineFlow(
  {
    name: 'personalizedFlaccidityRoutineFlow',
    inputSchema: PersonalizedFlaccidityRoutineInputSchema,
    outputSchema: PersonalizedFlaccidityRoutineOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedFlaccidityRoutinePrompt(input);
    return output!;
  }
);
