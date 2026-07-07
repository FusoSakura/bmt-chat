import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

function StickerIcon({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className="shadow-level-1 mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl"
      style={{ backgroundColor: color }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

const stickers = [
  { color: "var(--color-accent-sky)", top: "18%", left: "12%", size: 14 },
  { color: "var(--color-accent-pink)", top: "70%", left: "8%", size: 10 },
  { color: "var(--color-accent-teal)", top: "24%", left: "88%", size: 12 },
  { color: "var(--color-accent-orange)", top: "78%", left: "90%", size: 16 },
  { color: "var(--color-accent-purple)", top: "50%", left: "6%", size: 8 },
  { color: "var(--color-accent-green)", top: "12%", left: "70%", size: 10 },
];

export default async function Home() {
  const supabase = await createClient();
  const { data: photos } = await supabase
    .from("files")
    .select("id, file_name, storage_path, post_id")
    .order("created_at", { ascending: false })
    .limit(6);

  return (
    <div className="flex flex-1 flex-col">
      <section
        className="relative overflow-hidden px-6 py-28 text-center"
        style={{ backgroundColor: "var(--color-secondary)" }}
      >
        {stickers.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              backgroundColor: s.color,
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              filter: "blur(0.2px)",
              boxShadow: `0 0 24px ${s.color}`,
            }}
          />
        ))}

        <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
          <span className="badge-pill" style={{ backgroundColor: "transparent", borderColor: "rgba(255,255,255,0.3)", color: "#ffffff" }}>
            다기능 웹앱
          </span>
          <h1 className="text-display-1 text-white">같이 쓰는 작은 커뮤니티</h1>
          <p className="text-body-md max-w-md text-white/80">
            회원가입하고, 글을 남기고, 사진을 나눠보세요. BGG는 회원 인증과
            게시판, 사진 공유를 갖춘 작은 공간입니다.
          </p>
          <div className="mt-2 flex gap-3">
            <Link href="/board" className="btn-primary">
              게시판 둘러보기
            </Link>
            <Link
              href="/login"
              className="btn-secondary"
              style={{ backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.4)", color: "#ffffff" }}
            >
              로그인
            </Link>
          </div>
        </div>
      </section>

      {photos && photos.length > 0 && (
        <section className="mx-auto w-full max-w-4xl px-6 pt-16">
          <h2 className="text-heading-3 mb-6 text-center">회원들이 남긴 사진</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {photos.map((photo) => {
              const url = supabase.storage.from("uploads").getPublicUrl(photo.storage_path)
                .data.publicUrl;
              return (
                <Link
                  key={photo.id}
                  href={`/board/${photo.post_id}`}
                  className="shadow-level-1 relative block aspect-square overflow-hidden rounded-xl border border-hairline bg-canvas-soft transition hover:-translate-y-0.5"
                >
                  <Image
                    src={url}
                    alt={photo.file_name}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-4 px-6 py-16 sm:grid-cols-3">
        <div className="card">
          <StickerIcon color="var(--color-accent-sky)">
            <rect x="6" y="10.5" width="12" height="9" rx="2" />
            <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          </StickerIcon>
          <h3 className="text-title">회원 인증</h3>
          <p className="text-body-sm mt-1 text-ink-muted">
            이메일로 가입하고 로그인해 내 활동을 이어가세요.
          </p>
        </div>
        <div className="card">
          <StickerIcon color="var(--color-accent-pink)">
            <path d="M4 5.5h16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H9l-3.5 3V16H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z" />
            <path d="M7.5 9.5h9M7.5 12.5h6" />
          </StickerIcon>
          <h3 className="text-title">게시판</h3>
          <p className="text-body-sm mt-1 text-ink-muted">
            글을 쓰고, 댓글을 달고, 좋아요로 반응을 남겨보세요.
          </p>
        </div>
        <div className="card">
          <StickerIcon color="var(--color-accent-teal)">
            <path d="M3 7.5a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5Z" />
          </StickerIcon>
          <h3 className="text-title">사진 공유</h3>
          <p className="text-body-sm mt-1 text-ink-muted">
            글에 사진을 첨부해 함께 나눌 수 있어요.
          </p>
        </div>
      </section>
    </div>
  );
}
