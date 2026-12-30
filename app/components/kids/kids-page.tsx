import type { KidsListData } from "@/lib/types/kids/kids.types";
import { KidCard } from "@/app/components/kids/kid-card";
import { KidsHeader } from "@/app/components/kids/kids-header";
import { KidsSearch } from "@/app/components/kids/kids-search";

interface KidsPageProps {
  kidsListData: KidsListData;
}

export function KidsPage({ kidsListData }: KidsPageProps) {
  const { roomLabel, kidsCountLabel, kids } = kidsListData;

  return (
    <div className="mx-auto w-full max-w-[880px] px-10 pb-20 pt-[34px]">
      <KidsHeader />
      <KidsSearch />

      <div className="mb-[14px] flex items-center gap-3">
        <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-foreground">
          {roomLabel}
        </span>
        <span className="text-[13px] text-muted-soft">{kidsCountLabel}</span>
        <span className="h-px flex-1 bg-border-muted" />
      </div>

      <div className="grid grid-cols-2 gap-[14px]">
        {kids.map((kid) => (
          <KidCard key={kid.id} kid={kid} />
        ))}
      </div>
    </div>
  );
}
