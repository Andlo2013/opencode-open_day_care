import type { KidProfile } from "@/lib/types/kids/kids.types";

interface KidProfileHeaderProps {
  kid: KidProfile;
}

export function KidProfileHeader({ kid }: KidProfileHeaderProps) {
  return (
    <div className="flex items-center gap-[18px]">
      <div
        className="flex h-[84px] w-[84px] flex-none items-center justify-center rounded-full font-fredoka text-[34px] font-semibold"
        style={{
          backgroundColor: kid.avatarBackgroundColor,
          color: kid.avatarTextColor,
        }}
      >
        {kid.initials}
      </div>

      <div className="flex-1">
        <h1 className="m-0 font-fredoka text-[28px] font-semibold text-foreground">
          {kid.fullName}
        </h1>
        <p className="m-0 mt-[3px] text-[15px] text-muted">
          {kid.ageLabel} · {kid.roomName}
        </p>
      </div>

      <button
        type="button"
        className="rounded-xl border-[1.5px] border-border bg-surface px-4 py-[9px] text-[14px] font-bold text-text-secondary"
      >
        Editar
      </button>
    </div>
  );
}
