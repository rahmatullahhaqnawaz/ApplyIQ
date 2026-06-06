const features = [
  {
    title: "Personalized cover letters",
    description:
      "Generate internship cover letters matched to each role and company — in the tone German recruiters expect.",
    icon: "✉️",
  },
  {
    title: "Gap analysis reports",
    description:
      "See what skills or experience you're missing for a role, and get actionable steps to close the gap.",
    icon: "📊",
  },
  {
    title: "Application tracking",
    description:
      "Keep every application, deadline, and follow-up in one place instead of scattered spreadsheets.",
    icon: "📋",
  },
];

export function ProductIntro() {
  return (
    <section className="border-t border-slate-100 bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              What is ApplyIQ?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              ApplyIQ is an AI assistant built for international students
              applying to internships in Germany. Navigating German application
              culture, language expectations, and visa-related paperwork is hard
              enough — we handle the repetitive writing and organization so you
              can focus on standing out.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Start by uploading your CV. We extract your background, you
              confirm the details, and your profile becomes the foundation for
              everything else.
            </p>
          </div>

          <div className="space-y-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="text-2xl" aria-hidden>
                  {feature.icon}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
