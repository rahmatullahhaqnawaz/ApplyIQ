import Link from "next/link";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: { icon: "h-8 w-8 text-sm", text: "text-lg" },
    md: { icon: "h-10 w-10 text-base", text: "text-xl" },
    lg: { icon: "h-12 w-12 text-lg", text: "text-2xl" },
  };

  const s = sizes[size];

  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      <div
        className={`${s.icon} flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-bold text-white shadow-md shadow-brand-500/25 transition group-hover:shadow-lg group-hover:shadow-brand-500/30`}
      >
        IQ
      </div>
      <span className={`${s.text} font-bold tracking-tight text-slate-900`}>
        Apply<span className="text-brand-600">IQ</span>
      </span>
    </Link>
  );
}
