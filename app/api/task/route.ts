import { createClient } from '@/lib/supabase/server';
import { prisma } from '@/lib/prismaClient';

// タスク一覧取得処理
export async function GET() {
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.getUser();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }

  const tasks = await prisma.task.findMany({
    where: {
      authorId: userData.user.id,
    },
  });

  return Response.json(tasks, { status: 200, headers: { 'Content-Type': 'application/json' } });
}

