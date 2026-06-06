import { Logo } from "@/components/Logo";
import { ProgressSteps } from "@/components/layout/ProgressSteps";

interface StepLayoutProps {
  currentStep: number;
  title: string;
  description: string;
  children: React.ReactNode;
}

export function StepLayout({
  currentStep,
  title,
  description,
  children,
}: StepLayoutProps) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-50/80 via-white to-white">
      <div className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-8 animate-fade-in">
          <Logo size="sm" />
        </div>

        <ProgressSteps currentStep={currentStep} className="mb-10" />

        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            {description}
          </p>
        </div>

        <div className="animate-fade-in-up stagger-1">{children}</div>
      </div>
    </main>
  );
}
