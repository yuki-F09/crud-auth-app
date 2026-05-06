import Button from '@/components/Button';
import PageTitle from '@/components/PageTitle';

const Row = ({ title, content }: { title: string; content: string }) => {
  return (
    <div className="flex flex-row gap-2 w-full">
      <p className="w-20">{title}</p>
      <p className="border py-1 px-2 bg-white">{content}</p>
    </div>
  );
};

// タスク詳細画面
export default function TaskDetailPage() {
  return (
    <>
      <PageTitle title="タスク詳細" />
      <div className="flex flex-col gap-5">
        <Row title="タイトル" content="タスク1" />
        <Row title="詳細" content="タスク1の詳細" />
        <Row title="ステータス" content="未着手" />
        <Row title="期限" content="2021-01-01" />
        <div className="flex flex-row gap-3">
          <Button color="secondary">編集</Button>
          <Button color="danger">削除</Button>
        </div>
      </div>
    </>
  );
}
