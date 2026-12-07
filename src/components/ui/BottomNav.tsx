"use client";

import { CalendarDays, Home, MessageSquareHeart, Sparkles, User, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { DISCLAIMER } from "@/lib/brand";
import { cn } from "./cn";

const TABS = [
  { href: "/beranda", label: "Beranda", Icon: Home },
  { href: "/meal-plan", label: "Meal Plan", Icon: CalendarDays },
  { href: "/profil", label: "Profil", Icon: User },
];

/** Menu tambahan yang hanya muat di sidebar laptop. */
const SIDEBAR_EXTRA = [
  { href: "/premium", label: "Premium", Icon: Sparkles },
  { href: "/masukan", label: "Beri masukan", Icon: MessageSquareHeart },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`) || (href === "/meal-plan" && pathname.startsWith("/menu/"));
}

/** Isi tab HP; langsung tampil aktif begitu ditekan (sebelum halaman selesai dimuat). */
function TabContent({ label, Icon, active }: { label: string; Icon: LucideIcon; active: boolean }) {
  const { pending } = useLinkStatus();
  const on = active || pending;
  return (
    <span
      className={cn(
        "flex h-full flex-col items-center justify-center gap-1 transition-colors",
        on ? "text-label-style text-primary-strong" : "text-caption text-text-muted",
      )}
    >
      <span
        className={cn(
          "flex h-8 w-14 items-center justify-center rounded-full transition-colors",
          on && "bg-primary-soft",
        )}
      >
        <Icon size={22} aria-hidden className={cn(pending && "animate-pulse")} />
      </span>
      {label}
    </span>
  );
}

/** Item sidebar laptop. */
function SideItemContent({ label, Icon, active }: { label: string; Icon: LucideIcon; active: boolean }) {
  const { pending } = useLinkStatus();
  const on = active || pending;
  return (
    <span
      className={cn(
        "flex h-11 items-center gap-3 rounded-md px-3 text-body transition-colors",
        on ? "bg-primary-soft font-semibold text-primary-strong" : "text-text hover:bg-bg",
      )}
    >
      <Icon size={20} aria-hidden className={cn(on ? "text-primary-strong" : "text-text-muted", pending && "animate-pulse")} />
      {label}
    </span>
  );
}

/**
 * Navigasi utama: bottom bar di HP (< lg) dan sidebar kiri di laptop (≥ lg).
 * `mobile={false}` menyembunyikan bottom bar (mis. halaman detail) tetapi sidebar tetap tampil di laptop.
 */
export function BottomNav({ mobile = true }: { mobile?: boolean }) {
  const pathname = usePathname();
  return (
    <>
      {mobile && (
        <nav
          aria-label="Navigasi utama"
          className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-app border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <ul className="flex h-18">
            {TABS.map(({ href, label, Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href} className="flex-1">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className="block h-full active:bg-primary-soft/60"
                  >
                    <TabContent label={label} Icon={Icon} active={active} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      <aside
        aria-label="Navigasi utama"
        className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col gap-8 border-r border-border bg-surface px-4 py-6 lg:flex"
      >
        <Link href="/beranda" className="px-3" aria-label="Smart NutriPlan — Beranda">
          <Image src="/brand/logo-horizontal.png" alt="Smart NutriPlan" width={152} height={64} priority />
        </Link>
        <nav className="flex flex-col gap-1">
          {[...TABS, ...SIDEBAR_EXTRA].map(({ href, label, Icon }, i) => {
            const active = isActive(pathname, href);
            return (
              <div key={href} className={cn(i === TABS.length && "mt-4 border-t border-border pt-4")}>
                <Link href={href} aria-current={active ? "page" : undefined} className="block">
                  <SideItemContent label={label} Icon={Icon} active={active} />
                </Link>
              </div>
            );
          })}
        </nav>
        <p className="mt-auto px-3 text-caption text-text-muted">{DISCLAIMER}</p>
      </aside>
    </>
  );
}

/** Spacer supaya konten tidak tertutup bottom bar HP. */
export function BottomNavSpacer() {
  return <div aria-hidden className="h-[calc(5rem+env(safe-area-inset-bottom))] lg:hidden" />;
}

/**
 * Kerangka halaman aplikasi (setelah login).
 * HP: satu kolom penuh + bottom bar. Laptop: sidebar kiri + area konten di tengah.
 * - `width="wide"`  : dasbor/daftar (maks 1024px, boleh grid 2 kolom)
 * - `width="narrow"`: formulir & bacaan (maks 672px)
 */
export function AppPage({
  children,
  mobileNav = true,
  width = "wide",
  className,
}: {
  children: ReactNode;
  mobileNav?: boolean;
  width?: "wide" | "narrow";
  className?: string;
}) {
  return (
    <>
      <div className="flex flex-1 flex-col lg:pl-64">
        <main
          className={cn(
            "mx-auto flex w-full flex-1 flex-col gap-6 px-6 pt-6 lg:px-10 lg:pt-10 lg:pb-12",
            width === "wide" ? "lg:max-w-5xl" : "lg:max-w-2xl",
            !mobileNav && "pb-10",
            className,
          )}
        >
          {children}
          {mobileNav && <BottomNavSpacer />}
        </main>
      </div>
      <BottomNav mobile={mobileNav} />
    </>
  );
}
