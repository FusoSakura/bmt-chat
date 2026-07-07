import { login, signup } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-20">
      <div className="card shadow-level-1">
        <h1 className="text-heading-3">로그인 / 회원가입</h1>
        <p className="text-body-sm mt-1 text-ink-muted">
          이메일로 가입하거나 로그인하세요.
        </p>

        {message && (
          <p
            className="text-caption mt-4 rounded-md px-3 py-2"
            style={{ backgroundColor: "#eaf4ff", color: "var(--color-primary-active)" }}
          >
            {message}
          </p>
        )}
        {error && (
          <p
            className="text-caption mt-4 rounded-md px-3 py-2"
            style={{ backgroundColor: "#fdecea", color: "#a1260d" }}
          >
            {error}
          </p>
        )}

        <form className="mt-6 flex flex-col gap-3">
          <input
            name="username"
            placeholder="닉네임 (회원가입 시)"
            className="input-field"
          />
          <input
            name="email"
            type="email"
            placeholder="이메일"
            required
            className="input-field"
          />
          <input
            name="password"
            type="password"
            placeholder="비밀번호"
            required
            minLength={6}
            className="input-field"
          />
          <div className="mt-2 flex gap-2">
            <button formAction={login} className="btn-primary flex-1">
              로그인
            </button>
            <button formAction={signup} className="btn-utility flex-1">
              회원가입
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
