'use server';

/**
 * @fileOverview An AI agent that generates encouraging messages for users based on their sobriety goals and shared stories.
 *
 * - generateEncouragementMessage - A function that generates encouraging messages.
 * - GenerateEncouragementMessageInput - The input type for the generateEncouragementMessage function.
 * - GenerateEncouragementMessageOutput - The return type for the generateEncouragementMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEncouragementMessageInputSchema = z.object({
  sobrietyGoals: z
    .string()
    .describe('The user\'s sobriety goals.'),
  sharedStory: z.string().describe('The user\'s shared story.'),
});
export type GenerateEncouragementMessageInput = z.infer<
  typeof GenerateEncouragementMessageInputSchema
>;

const GenerateEncouragementMessageOutputSchema = z.object({
  encouragementMessage: z
    .string()
    .describe('The AI-generated encouraging message for the user.'),
});
export type GenerateEncouragementMessageOutput = z.infer<
  typeof GenerateEncouragementMessageOutputSchema
>;

export async function generateEncouragementMessage(
  input: GenerateEncouragementMessageInput
): Promise<GenerateEncouragementMessageOutput> {
  return generateEncouragementMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEncouragementMessagePrompt',
  input: {schema: GenerateEncouragementMessageInputSchema},
  output: {schema: GenerateEncouragementMessageOutputSchema},
  prompt: `You are a supportive AI assistant designed to provide encouragement to users on their sobriety journey.\n\n  Based on the user's sobriety goals and their shared story, generate an encouraging message to help them stay motivated and supported.\n\n  Sobriety Goals: {{{sobrietyGoals}}}\n  Shared Story: {{{sharedStory}}}\n\n  Encouraging Message:`,
});

const generateEncouragementMessageFlow = ai.defineFlow(
  {
    name: 'generateEncouragementMessageFlow',
    inputSchema: GenerateEncouragementMessageInputSchema,
    outputSchema: GenerateEncouragementMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
