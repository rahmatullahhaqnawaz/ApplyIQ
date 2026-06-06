import { Button } from "@/components/Button";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 py-24">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
          Ready to build your professional profile?
        </h2>
        <p className="mt-5 text-lg text-brand-100">
          Join thousands of professionals who&apos;ve transformed their CVs into
          structured profiles in minutes.
        </p>
        <div className="mt-10">
          <Button
            href="/onboarding"
            className="bg-white px-8 py-4 text-base text-brand-700 shadow-xl hover:bg-brand-50 hover:shadow-2xl"
          >
            Create My Profile
          </Button>
        </div>
      </div>
    </section>
  );
}
