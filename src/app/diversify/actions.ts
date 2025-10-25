'use server';

import { suggestDiversificationPlans } from '@/ai/flows/suggest-diversification-plans';
import { z } from 'zod';

const DiversificationSchema = z.object({
  portfolioComposition: z.string().min(10, 'Please describe your portfolio in more detail.'),
  riskTolerance: z.enum(['low', 'medium', 'high']),
  investmentGoals: z.string().min(10, 'Please describe your investment goals in more detail.'),
});

type State = {
  message?: string | null;
  plan?: string | null;
  errors?: {
    portfolioComposition?: string[];
    riskTolerance?: string[];
    investmentGoals?: string[];
  };
};

export async function getDiversificationPlan(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = DiversificationSchema.safeParse({
    portfolioComposition: formData.get('portfolioComposition'),
    riskTolerance: formData.get('riskTolerance'),
    investmentGoals: formData.get('investmentGoals'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to get diversification plan.',
      plan: null,
    };
  }
  
  const { portfolioComposition, riskTolerance, investmentGoals } = validatedFields.data;

  try {
    const result = await suggestDiversificationPlans({
      portfolioComposition,
      riskTolerance,
      investmentGoals,
    });
    return { message: 'Success!', plan: result.diversificationPlan };
  } catch (e) {
    return { message: 'An error occurred while generating the plan.', plan: null };
  }
}
