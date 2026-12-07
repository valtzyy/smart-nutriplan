import { MasukanForm } from "@/components/MasukanForm";
import { AppPage } from "@/components/ui/BottomNav";
import { TopBar } from "@/components/ui/TopBar";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Beri masukan — Smart NutriPlan" };

export default async function MasukanPage() {
  await requireUser();
  return (
    <AppPage mobileNav={false} width="narrow">
      <TopBar href="/beranda" />
      <div className="flex flex-col gap-2">
        <h1 className="text-h2-style text-text">Bantu kami jadi lebih baik</h1>
        <p className="text-body text-text-muted">
          Cuma sekitar 1 menit. Jawab sejujurnya, ya — kritik paling membantu kami.
        </p>
      </div>
      <MasukanForm />
    </AppPage>
  );
}
