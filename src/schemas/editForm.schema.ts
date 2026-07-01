import { z } from 'zod';

export const editFormSchema = z.object({
  title: z.string().min(1, '제목을 입력해주세요.'),
  content: z
    .string()
    .min(1, '내용을 입력해주세요.')
    .refine(
      (val) => val.replace(/<[^>]*>/g, '').trim().length > 0,
      '내용을 입력해주세요.'
    ),
});

export type EditFormValues = z.infer<typeof editFormSchema>;
export type EditFormErrors = Partial<Record<keyof EditFormValues, string>>;
