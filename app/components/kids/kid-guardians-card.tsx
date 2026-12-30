import type { KidGuardian } from "@/lib/types/kids/kids.types";

interface KidGuardiansCardProps {
  guardians: KidGuardian[];
}

export function KidGuardiansCard({ guardians }: KidGuardiansCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface px-[18px] py-4">
      <div className="mb-[14px] text-[12.5px] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
        PADRES VINCULADOS
      </div>

      <div className="flex flex-col gap-[14px]">
        {guardians.map((guardian) => (
          <div key={guardian.id} className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 flex-none items-center justify-center rounded-full font-fredoka text-[16px] font-semibold text-white"
              style={{ backgroundColor: guardian.avatarBackgroundColor }}
            >
              {guardian.initials}
            </div>

            <div className="min-w-0 flex-1">
              <div className="text-[14.5px] font-extrabold text-foreground">
                {guardian.fullName}
              </div>
              <div className="text-[12.5px] text-muted-soft">
                {guardian.relationLabel}
              </div>
            </div>

            <span
              className="flex-none rounded-full px-[9px] py-1 text-[10.5px] font-extrabold"
              style={
                guardian.status === "active"
                  ? { backgroundColor: "#CFEBD8", color: "#3E9B6C" }
                  : { backgroundColor: "#F7E7A6", color: "#9A7B1E" }
              }
            >
              {guardian.statusLabel}
            </span>
          </div>
        ))}

        <button
          type="button"
          className="flex items-center gap-3 pt-2 text-left"
        >
          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span className="text-[14.5px] font-extrabold text-[#C5503A]">
            Vincular otro padre
          </span>
        </button>
      </div>
    </div>
  );
}
