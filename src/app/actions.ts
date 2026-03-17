
'use server';

import {
  generatePersonalizedFlaccidityRoutine,
  type PersonalizedFlaccidityRoutineOutput,
} from '@/ai/flows/personalized-flaccidity-routine-generation';
import { z } from 'zod';

const routineSchema = z.object({
  userGoals: z.string().min(10, { message: 'Por favor, descreva seus objetivos com mais detalhes (mínimo 10 caracteres).' }),
  bodyCharacteristics: z.string().min(10, { message: 'Por favor, descreva suas características corporais com mais detalhes (mínimo 10 caracteres).' }),
});

export type FormState = {
  message: 'idle' | 'success' | 'error';
  issues?: string[];
  data?: PersonalizedFlaccidityRoutineOutput;
};

export async function getPersonalizedRoutine(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {

  const validatedFields = routineSchema.safeParse({
    userGoals: formData.get('userGoals'),
    bodyCharacteristics: formData.get('bodyCharacteristics'),
  });

  if (!validatedFields.success) {
    return {
      message: 'error',
      issues: validatedFields.error.flatten().fieldErrors.userGoals || validatedFields.error.flatten().fieldErrors.bodyCharacteristics,
    };
  }

  try {
    const result = await generatePersonalizedFlaccidityRoutine(validatedFields.data);
    return { message: 'success', data: result };
  } catch (error) {
    console.error(error);
    return { message: 'error', issues: ['Ocorreu um erro ao gerar sua rotina. Por favor, tente novamente mais tarde.'] };
  }
}
