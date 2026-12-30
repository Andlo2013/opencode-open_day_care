import type { KidInfoField } from "@/lib/types/kids/kids.types";

interface KidInfoCardProps {
  fields: KidInfoField[];
}

export function KidInfoCard({ fields }: KidInfoCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      {fields.map((field, index) => {
        const isLast = index === fields.length - 1;

        return (
          <div
            key={field.label}
            className={`flex justify-between px-[18px] py-[15px] ${
              isLast ? "" : "border-b border-[#F0E6D8]"
            }`}
          >
            <span className="text-[14.5px] text-muted">{field.label}</span>
            <span className="text-[14.5px] font-extrabold text-foreground">
              {field.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
