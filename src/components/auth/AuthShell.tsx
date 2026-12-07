import type { ReactNode } from "react";
import { BrandPanel } from "@/components/BrandPanel";
import { TopBar } from "@/components/ui/TopBar";

/** HP: satu kolom. Laptop: panel merek di kiri, formulir di tengah kanan (maks 448px). */
export function AuthShell({
  back,
  title,
  subtitle,
  children,
}: {
  back: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col lg:grid lg:min-h-dvh lg:grid-cols-2">
      <BrandPanel />
      <main className="flex flex-1 flex-col gap-6 px-6 pt-6 pb-10 lg:justify-center lg:px-12 lg:py-12">
        <div className="flex w-full flex-col gap-6 lg:mx-auto lg:max-w-md">
          <TopBar href={back} />
          <div className="flex flex-col gap-2">
            <h1 className="text-h1-style text-text">{title}</h1>
            {subtitle && <p className="text-body text-text-muted">{subtitle}</p>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
