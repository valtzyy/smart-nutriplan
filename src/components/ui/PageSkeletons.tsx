import { AppPage } from "./BottomNav";
import { LoadingLabel, MealCardSkeleton, Skeleton } from "./Skeleton";

export function BerandaSkeleton() {
  return (
    <AppPage>
      <LoadingLabel />
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-7 w-40" />
        </div>
        <Skeleton className="size-11 rounded-full" />
      </div>
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-lg bg-primary-strong/90 p-5 lg:p-7">
            <div className="h-3 w-32 animate-pulse rounded-md bg-on-primary/30" />
            <div className="h-10 w-40 animate-pulse rounded-md bg-on-primary/30" />
            <div className="h-2 w-full animate-pulse rounded-full bg-on-primary/25" />
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-md bg-on-primary/15" />
              ))}
            </div>
          </div>
          <Skeleton className="h-5 w-36" />
          <MealCardSkeleton />
        </div>
        <div className="hidden flex-col gap-4 lg:flex">
          <Skeleton className="h-28 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
          <Skeleton className="h-20 w-full rounded-lg" />
        </div>
      </div>
    </AppPage>
  );
}

export function MealPlanSkeleton() {
  return (
    <AppPage className="gap-5">
      <LoadingLabel />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-3 w-28" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-7 w-32 rounded-full" />
        <Skeleton className="h-7 w-28 rounded-full" />
      </div>
      <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
        {[0, 1, 2, 3].map((i) => (
          <MealCardSkeleton key={i} />
        ))}
      </div>
    </AppPage>
  );
}

export function DetailSkeleton() {
  return (
    <AppPage mobileNav={false}>
      <LoadingLabel />
      <Skeleton className="size-11 rounded-full" />
      <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
        <div className="flex flex-col gap-6">
          <Skeleton className="aspect-[16/10] w-full rounded-lg" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-12 w-full" />
          ))}
        </div>
      </div>
    </AppPage>
  );
}

/** `withNav`: halaman bertab (Profil). Tanpa itu: halaman formulir tanpa bottom bar di HP. */
export function FormSkeleton({ withNav = false }: { withNav?: boolean }) {
  return (
    <AppPage mobileNav={withNav} width={withNav ? "wide" : "narrow"}>
      <LoadingLabel />
      <Skeleton className="size-11 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-full" />
      </div>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex flex-col gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-13 w-full" />
        </div>
      ))}
    </AppPage>
  );
}

/** Skeleton onboarding: kartu di tengah (tanpa navigasi aplikasi). */
export function OnboardingSkeleton() {
  return (
    <main className="flex flex-1 flex-col gap-6 px-6 pt-6 lg:items-center lg:justify-center lg:py-12">
      <div className="flex w-full flex-col gap-6 lg:max-w-xl lg:rounded-lg lg:border lg:border-border lg:bg-surface lg:p-10">
        <LoadingLabel />
        <Skeleton className="h-1 w-full" />
        <Skeleton className="h-7 w-2/3" />
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-13 w-full" />
        ))}
      </div>
    </main>
  );
}
