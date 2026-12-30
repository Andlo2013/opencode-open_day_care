import type { Post, PostType } from "@/lib/types/feed/feed.types";

interface PostCardProps {
  post: Post;
}

const postTypeConfig: Record<
  PostType,
  { label: string; backgroundColor: string; color: string }
> = {
  achievement: {
    label: "LOGRO",
    backgroundColor: "#CFEBD8",
    color: "#3E9B6C",
  },
  activity: {
    label: "ACTIVIDAD",
    backgroundColor: "#C7E7F1",
    color: "#2E89A6",
  },
  announcement: {
    label: "ANUNCIO",
    backgroundColor: "#CCD8F4",
    color: "#4E72C8",
  },
};

function PostAuthorAvatar({ post }: { post: Post }) {
  if (post.author.avatarKind === "announcement") {
    return (
      <div
        className="flex h-11 w-11 flex-none items-center justify-center rounded-full"
        style={{ backgroundColor: "#CCD8F4", color: "#4E72C8" }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="flex h-11 w-11 flex-none items-center justify-center rounded-full font-fredoka text-[17px] font-semibold"
      style={{ backgroundColor: "#A9D9E8", color: "#1F7A93" }}
    >
      {post.author.initials}
    </div>
  );
}

export function PostCard({ post }: PostCardProps) {
  const typeConfig = postTypeConfig[post.type];
  const publishedByLabel = post.publishedByCurrentUser ? " · publicado por vos" : "";

  return (
    <article className="rounded-[20px] border border-border bg-surface px-[22px] py-5 shadow-[0_4px_16px_-12px_rgba(120,90,60,.5)]">
      <div className="mb-[14px] flex items-center gap-3">
        <PostAuthorAvatar post={post} />
        <div className="flex-1">
          <div className="font-fredoka text-[16.5px] font-semibold text-foreground">
            {post.author.name}
          </div>
          <div className="text-[12.5px] text-muted-soft">
            {post.publishedAtLabel}
            {publishedByLabel}
          </div>
        </div>
        <div
          className="flex items-center gap-[7px] rounded-full px-3 py-[6px]"
          style={{ backgroundColor: typeConfig.backgroundColor }}
        >
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: typeConfig.color }}
          />
          <span
            className="text-[12px] font-extrabold tracking-[0.5px]"
            style={{ color: typeConfig.color }}
          >
            {typeConfig.label}
          </span>
        </div>
      </div>

      <div className="mb-[10px] text-[12.5px] text-muted-soft">Para: {post.audienceLabel}</div>

      <p className="m-0 text-[15.5px] leading-[1.55] text-[#4A4038]">{post.body}</p>

      {post.photo ? (
        <div className="mt-[14px] flex h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-[#DBCDBA] bg-surface-muted text-muted-icon">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.6-3.6a2 2 0 0 0-2.8 0L6 21" />
          </svg>
          <span className="text-[13.5px]">{post.photo.caption}</span>
        </div>
      ) : null}

      <div className="mt-4 flex items-center gap-[18px] border-t border-border-soft pt-[14px]">
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-coral">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="#E0654A"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21.2l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
          {post.likesCount}
        </span>
        <span className="flex items-center gap-[7px] text-[14px] font-bold text-muted">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
          </svg>
          {post.commentsCount}
        </span>
        <span className="flex-1" />
        <span className="text-[14px] font-extrabold text-coral-dark">Editar</span>
      </div>
    </article>
  );
}
