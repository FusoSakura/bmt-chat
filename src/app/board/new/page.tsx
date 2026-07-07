import { createPost } from "../actions";

export default async function NewPostPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-4 px-6 py-16">
      <h1 className="text-heading-2">글쓰기</h1>

      {error && (
        <p
          className="text-caption rounded-md px-3 py-2"
          style={{ backgroundColor: "#fdecea", color: "#a1260d" }}
        >
          {error}
        </p>
      )}

      <form action={createPost} className="card shadow-level-1 flex flex-col gap-3">
        <input name="title" placeholder="제목" required className="input-field" />
        <textarea
          name="content"
          placeholder="내용"
          required
          rows={10}
          className="input-field"
        />
        <button type="submit" className="btn-primary self-start">
          등록
        </button>
      </form>
    </div>
  );
}
