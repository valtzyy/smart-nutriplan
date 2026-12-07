import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlateIllustration } from "@/components/ui/PlateIllustration";

const NILAI = [
  "Meal plan harian dari masakan lokal",
  "Takaran rumah tangga: centong, potong, mangkok",
  "Otomatis menghindari alergi & pantanganmu",
];

/** Panel merek kiri untuk tampilan laptop (Welcome, Masuk, Daftar, dll.). Tersembunyi di HP. */
export function BrandPanel() {
  return (
    <aside className="sticky top-0 hidden h-dvh flex-col justify-between bg-primary-soft px-12 py-10 lg:flex">
      <Link href="/" aria-label="Smart NutriPlan — halaman utama">
        <Image src="/brand/logo-horizontal.png" alt="Smart NutriPlan" width={190} height={80} priority />
      </Link>
      <div className="flex flex-col items-center gap-8">
        <div className="w-64 [&_svg]:w-64">
          <PlateIllustration />
        </div>
        <div className="flex max-w-sm flex-col gap-4">
          <p className="text-center text-h2-style text-text">Porsi tepat, hidup sehat</p>
          <ul className="flex flex-col gap-2">
            {NILAI.map((n) => (
              <li key={n} className="flex items-start gap-2 text-body text-text">
                <Check size={18} aria-hidden className="mt-0.5 shrink-0 text-primary-strong" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-caption text-text-muted">© Smart NutriPlan · Kelompok 7 Bisnis Digital</p>
    </aside>
  );
}
