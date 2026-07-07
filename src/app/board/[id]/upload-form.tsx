"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function UploadForm({ postId }: { postId: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploadedName(null);

    if (!file.type.startsWith("image/")) {
      setError("사진 파일만 첨부할 수 있어요.");
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setPending(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setError("로그인이 필요합니다.");
      setPending(false);
      return;
    }

    const storagePath = `${user.id}/${Date.now()}-${file.name}`;
    const { error: uploadError } = await supabase.storage
      .from("uploads")
      .upload(storagePath, file);

    if (uploadError) {
      setError(uploadError.message);
      setPending(false);
      return;
    }

    const { error: insertError } = await supabase.from("files").insert({
      owner_id: user.id,
      post_id: postId,
      storage_path: storagePath,
      file_name: file.name,
      mime_type: file.type,
      size_bytes: file.size,
    });

    setPending(false);
    if (inputRef.current) inputRef.current.value = "";

    if (insertError) {
      setError(insertError.message);
      return;
    }

    setUploadedName(file.name);
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={pending}
        className="hidden"
      />
      <button
        type="button"
        disabled={pending}
        onClick={() => inputRef.current?.click()}
        className="btn-utility disabled:opacity-50"
      >
        {pending ? "업로드 중..." : "사진 선택"}
      </button>
      {error && (
        <span className="text-caption" style={{ color: "#a1260d" }}>
          {error}
        </span>
      )}
      {!error && uploadedName && (
        <span className="text-caption" style={{ color: "var(--color-accent-green)" }}>
          ✓ {uploadedName} 업로드 완료
        </span>
      )}
    </div>
  );
}
