import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function BoardPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("posts")
    .select("id, title, created_at, profiles!posts_author_id_fkey(username)")
    .order("created_at", { ascending: false });

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-heading-2">게시판</h1>
        <Link href="/board/new" className="btn-primary">
          글쓰기
        </Link>
      </div>

      <ul className="flex flex-col gap-3">
        {posts?.map((post) => (
          <li key={post.id}>
            <Link
              href={`/board/${post.id}`}
              className="card shadow-level-1 flex items-center justify-between transition hover:-translate-y-0.5"
            >
              <span className="text-title">{post.title}</span>
              <span className="badge-pill">
                {(post.profiles as unknown as { username: string } | null)?.username ?? "익명"}
              </span>
            </Link>
          </li>
        ))}
        {posts?.length === 0 && (
          <li className="card text-body-sm text-center text-ink-muted">
            아직 글이 없습니다. 첫 글을 남겨보세요.
          </li>
        )}
      </ul>
    </div>
  );
}
