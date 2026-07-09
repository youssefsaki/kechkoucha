import { KechkouchaSymbol } from "@/components/ui/kechkoucha-symbol";

export default function SymbolDemoPage() {
  return (
    <main
      data-testid="symbol-demo-page"
      className="flex min-h-dvh flex-col items-center justify-center gap-12 bg-background-secondary px-6 py-12"
    >
      <section className="flex flex-col items-center gap-4">
        <p className="text-sm uppercase tracking-widest text-text-secondary">
          On light
        </p>
        <KechkouchaSymbol className="h-28 w-auto text-text-primary sm:h-36" />
      </section>

      <section
        className="flex flex-col items-center gap-4 rounded-xl bg-[#c99e75] px-10 py-10"
        data-testid="symbol-demo-tan"
      >
        <p className="text-sm uppercase tracking-widest text-white/80">
          On tan (like your photo)
        </p>
        <KechkouchaSymbol className="h-28 w-auto text-white sm:h-36" />
      </section>

      <section
        className="relative flex min-h-[280px] w-full max-w-md flex-col items-center justify-center gap-4 overflow-hidden rounded-xl"
        data-testid="symbol-demo-sunset"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/ocean-sunset-bg.png)" }}
          aria-hidden="true"
        />
        <p className="relative z-10 text-sm uppercase tracking-widest text-white/90">
          On sunset photo
        </p>
        <KechkouchaSymbol className="relative z-10 h-28 w-auto text-white sm:h-36" />
      </section>
    </main>
  );
}
