'use server';

import { enhanceDescription } from '@/ai/flows/project-description-enhancement';
import { z } from 'zod';

const inputSchema = z.string().min(10, "Text must be at least 10 characters long.").max(500, "Text cannot exceed 500 characters.");

export async function getEnhancedDescription(text: string): Promise<{ success: boolean; data?: string; error?: string }> {
  const validation = inputSchema.safeParse(text);

  if (!validation.success) {
    return { success: false, error: validation.error.errors[0].message };
  }

  try {
    const result = await enhanceDescription({ text });
    return { success: true, data: result.enhancedText };
  } catch (e) {
    console.error(e);
    return { success: false, error: "Failed to generate suggestion. Please try again." };
  }
}
