"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarNav() {
  const pathname = usePathname();
  const isFeedActive = pathname === "/";
  const isKidsActive = pathname === "/kids" || pathname.startsWith("/kids/");

  const navItemBaseClassName =
    "flex items-center gap-3 rounded-xl px-3 py-[11px] text-[14.5px]";
  const navItemActiveClassName =
    "bg-coral-soft font-extrabold text-coral-strong";
  const navItemInactiveClassName =
    "bg-transparent font-semibold text-text-secondary";

  return (
    <nav className="flex flex-1 flex-col gap-1">
      <Link
        href="/"
        className={`${navItemBaseClassName} ${
          isFeedActive ? navItemActiveClassName : navItemInactiveClassName
        }`}
      >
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
          <path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
        </svg>
        Feed
      </Link>

      <Link
        href="/kids"
        className={`${navItemBaseClassName} ${
          isKidsActive ? navItemActiveClassName : navItemInactiveClassName
        }`}
      >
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
          <circle cx="9" cy="7" r="3" />
          <circle cx="17" cy="9" r="2.4" />
          <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 20a5 5 0 0 1 5.5-4.9" />
        </svg>
        Niños
      </Link>

      <div className={`${navItemBaseClassName} ${navItemInactiveClassName}`}>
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
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>
        Avisos
      </div>

      <div className={`${navItemBaseClassName} ${navItemInactiveClassName}`}>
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
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        Mi cuenta
      </div>
    </nav>
  );
}
