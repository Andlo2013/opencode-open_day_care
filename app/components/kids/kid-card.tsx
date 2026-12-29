import Link from "next/link";
import type { KidListItem } from "@/lib/types/kids/kids.types";

interface KidCardProps {
  kid: KidListItem;
}

export function KidCard({ kid }: KidCardProps) {
  return (
    <Link
      href={`/kids/${kid.id}`}
      className="flex min-w-0 items-center gap-[14px] rounded-[18px] border border-border bg-surface p-4 shadow-[0_4px_14px_-12px_rgba(120,90,60,.5)] transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#F2A78E]"
    >
      <div
        className="flex h-12 w-12 flex-none items-center justify-center rounded-full font-fredoka text-[19px] font-semibold"
        style={{
          backgroundColor: kid.avatarBackgroundColor,
          color: kid.avatarTextColor,
        }}
      >
        {kid.initials}
      </div>

      <div className="min-w-0 flex-1">
        <div className="font-fredoka text-[16px] font-semibold text-foreground">
          {kid.fullName}
        </div>
        <div className="text-[13px] text-muted-soft">
          {kid.ageLabel} · {kid.guardiansLabel}
        </div>
      </div>

      {kid.badge ? (
        <span
          className="flex-none rounded-full px-[9px] py-[5px] text-[11px] font-extrabold"
          style={
            kid.badge.tone === "danger"
              ? { backgroundColor: "#FBD8CC", color: "#D9684A" }
              : { backgroundColor: "#F9D2DE", color: "#C56486" }
          }
        >
          {kid.badge.label}
        </span>
      ) : (
        <svg
          className="flex-none"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#CBB89F"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      )}
    </Link>
  );
}
