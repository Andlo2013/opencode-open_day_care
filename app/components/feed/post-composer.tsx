interface PostComposerProps {
  currentUserInitials: string;
}

export function PostComposer({ currentUserInitials }: PostComposerProps) {
  return (
    <div className="mb-6 flex items-center gap-[14px] rounded-[18px] border border-border bg-surface px-[18px] py-[14px] shadow-[0_4px_14px_-10px_rgba(120,90,60,.4)]">
      <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-peach font-fredoka text-[16px] font-semibold text-white">
        {currentUserInitials}
      </div>
      <span className="flex-1 text-[15px] text-muted-soft">Compartí un momento…</span>
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-coral-soft text-coral">
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
      </span>
    </div>
  );
}
