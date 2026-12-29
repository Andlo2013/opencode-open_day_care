import Link from "next/link";
import type { KidProfile } from "@/lib/types/kids/kids.types";
import { KidAlertCard } from "@/app/components/kids/kid-alert-card";
import { KidGuardiansCard } from "@/app/components/kids/kid-guardians-card";
import { KidInfoCard } from "@/app/components/kids/kid-info-card";
import { KidProfileHeader } from "@/app/components/kids/kid-profile-header";

interface KidProfilePageProps {
  kid: KidProfile;
}

export function KidProfilePage({ kid }: KidProfilePageProps) {
  return (
    <div className="mx-auto w-full max-w-[820px] px-10 pb-20 pt-[34px]">
      <Link
        href="/kids"
        className="mb-5 flex items-center gap-[7px] text-[14px] font-bold text-muted"
      >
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
          <path d="m15 18-6-6 6-6" />
        </svg>
        Volver a Niños
      </Link>

      <div className="flex flex-wrap items-start gap-[26px]">
        <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
          <KidProfileHeader kid={kid} />
          {kid.alert ? <KidAlertCard alert={kid.alert} /> : null}
          <KidInfoCard fields={kid.infoFields} />
        </div>

        <div className="flex w-[300px] flex-none flex-col gap-[14px]">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-foreground px-3 py-[13px] text-[15px] font-extrabold text-white"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            Resumen del día
          </button>

          <KidGuardiansCard guardians={kid.guardians} />
        </div>
      </div>
    </div>
  );
}
