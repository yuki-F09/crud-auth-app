'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { createClient } from '@/lib/supabase/server';

type SignupState = { status?: number; message: string };

/** サインアップ処理 */
export async function signup(_: SignupState, formData: FormData): Promise<SignupState> {
  const supabase = await createClient();

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  };

  const { error } = await supabase.auth.signUp(data);

  if (error) {
    return { status: error.status, message: error.message };
  }

  revalidatePath('/', 'layout');
  redirect('/auth/signup/before-confirm');
}
