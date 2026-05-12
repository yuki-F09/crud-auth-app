'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prismaClient';
import { redirect } from 'next/navigation';

/** タスク更新処理 */
export async function updateTask(formData: FormData) {
  const data = {
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    status: formData.get('status') as string,
    deadline: formData.get('deadline') as string,
  };


  await prisma.task.update({
    where: { id: formData.get('id') as string },
    data,
  });

  revalidatePath('/', 'layout');
  redirect(`/task/${formData.get('id')}`);
}

export async function deleteTask(id: string) {

  await prisma.task.delete({ where: { id } });

  revalidatePath('/', 'layout');
  redirect('/task');
}
