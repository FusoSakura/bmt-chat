import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createComment, toggleLike } from "../actions";
import { UploadForm } from "./upload-form";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: post } = await supabase
    .from("posts")
    .select("id, title, content, created_at, profiles!posts_author_id_fkey(username)")
    .eq("id", id)
    .single();

  if (!post) notFound();

  const [{ data: comments }, { data: likes }, { data: files }] = await Promise.all([
    supabase
      .from("comments")
      .select("id, content, created_at, profiles(username)")
      .eq("post_id", id)
      .order("created_at", { ascending: true }),
    supabase.from("likes").select("user_id").eq("post_id", id),
    supabase.from("files").select("id, file_name, storage_path").eq("post_id", id),
  ]);

  const likeCount = likes?.length ?? 0;
  const alreadyLiked = !!user && !!likes?.some((like) => like.user_id === user.id);
  const createCommentForPost = createComment.bind(null, id);
  const toggleLikeForPost = toggleLike.bind(null, id, alreadyLiked);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <Link href="/board" className="text-body-sm text-ink-muted hover:text-ink">
        ← 목록으로
      </Link>

      <div className="card shadow-level-1 flex flex-col gap-4">
        <div>
          <h1 className="text-heading-2">{post.title}</h1>
          <span className="badge-pill mt-2 inline-flex">
            {(post.profiles as unknown as { username: string } | null)?.username ?? "익명"}
          </span>
        </div>

        <p className="text-body-md whitespace-pre-wrap text-ink-secondary">{post.content}</p>

        {files && files.length > 0 && (
          <div className="grid grid-cols-2 gap-3 border-t border-hairline pt-4 sm:grid-cols-3">
            {files.map((f) => {
              const url = supabase.storage.from("uploads").getPublicUrl(f.storage_path).data
                .publicUrl;
              return (
                <a
                  key={f.id}
                  href={url}
                  target="_blank"
                  className="shadow-level-1 relative block aspect-square overflow-hidden rounded-xl border border-hairline bg-canvas-soft"
                >
                  <Image
                    src={url}
                    alt={f.file_name}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </a>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-hairline pt-4">
          <UploadForm postId={id} />
          <form action={toggleLikeForPost}>
            <button type="submit" className="btn-utility">
              {alreadyLiked ? "❤️" : "🤍"} {likeCount}
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-title">댓글 {comments?.length ?? 0}</h2>
        <ul className="flex flex-col gap-2">
          {comments?.map((c) => (
            <li key={c.id} className="card">
              <span className="text-caption font-semibold text-ink">
                {(c.profiles as unknown as { username: string } | null)?.username ?? "익명"}
              </span>
              <p className="text-body-sm mt-1 text-ink-secondary">{c.content}</p>
            </li>
          ))}
        </ul>

        <form action={createCommentForPost} className="flex gap-2">
          <input
            name="content"
            placeholder="댓글을 입력하세요"
            required
            className="input-field flex-1"
          />
          <button type="submit" className="btn-primary">
            등록
          </button>
        </form>
      </div>
    </div>
  );
}
