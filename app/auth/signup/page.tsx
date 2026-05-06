import Input from '@/components/Input';
import PageTitle from '@/components/PageTitle';

// サインアップ画面
export default function SignupPage() {
  return (
    <>
      <PageTitle title="サインアップ" />
      <form className="flex flex-col gap-3">
        <Input label="ユーザー名" type="text" name="username" placeholder="ユーザー名" required />
        <Input label="メールアドレス" type="email" name="email" placeholder="example@gmail.com" required />
        <Input label="パスワード" type="password" name="password" placeholder="Password1234" required />
      </form>
    </>
  );
}
