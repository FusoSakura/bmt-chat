import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logout } from "./login/actions";

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-10 border-b border-hairline bg-canvas">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-title text-ink">
            BGG
          </Link>
          <nav className="flex items-center gap-6 text-body-sm text-ink-secondary">
            <Link href="/board" className="hover:text-ink">
              게시판
            </Link>
          </nav>
        </div>

        {user ? (
          <form action={logout} className="flex items-center gap-3">
            <span className="text-caption text-ink-muted">{user.email}</span>
            <button type="submit" className="btn-utility">
              로그아웃
            </button>
          </form>
        ) : (
          <Link href="/login" className="btn-utility">
            로그인
          </Link>
        )}
      </div>
    </header>
  );
}
