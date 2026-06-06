import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-100/60 via-transparent to-transparent" />
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-brand-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-8">
        <nav className="mb-20 flex items-center justify-between animate-fade-in">
          <Logo size="md" />
          <Button href="/onboarding" variant="secondary">
            Get Started
          </Button>
        </nav>

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-800">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
            </span>
            Intelligent CV extraction
          </p>

          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl animate-fade-in-up">
            Turn Your CV Into{" "}
            <span className="bg-gradient-to-r from-brand-600 to-brand-800 bg-clip-text text-transparent">
              Opportunities
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 animate-fade-in-up stagger-1">
            Upload your CV and instantly create a structured professional profile
            powered by intelligent data extraction.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up stagger-2">
            <Button href="/onboarding" className="min-w-[180px]">
              Get Started
            </Button>
            <Button href="/onboarding" variant="secondary" className="min-w-[180px]">
              Try Now
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-slate-200 pt-10 animate-fade-in-up stagger-3">
            {[
              { value: "2 min", label: "Average setup" },
              { value: "95%", label: "Extraction accuracy" },
              { value: "Free", label: "To get started" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
