"use client";

import { calculateProfileCompletion } from "@/lib/profile-completion";
import type { ActivityItem, UserProfile } from "@/types/profile";

interface ProfileDashboardProps {
  profile: UserProfile;
  activities: ActivityItem[];
}

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <h2 className="mb-5 text-lg font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ProfileDashboard({ profile, activities }: ProfileDashboardProps) {
  const completion = calculateProfileCompletion(profile);
  const initials = profile.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-bold text-white shadow-lg shadow-brand-500/25">
            {initials || "?"}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              {profile.fullName}
            </h1>
            {profile.professionalTitle && (
              <p className="mt-1 text-lg text-brand-600">
                {profile.professionalTitle}
              </p>
            )}
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              {profile.email && (
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                  {profile.email}
                </span>
              )}
              {profile.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  {profile.phone}
                </span>
              )}
              {profile.location && (
                <span className="inline-flex items-center gap-1.5">
                  <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  {profile.location}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Completion + Activity row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-1">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Profile completion
          </h2>
          <div className="relative mx-auto mb-4 flex h-28 w-28 items-center justify-center">
            <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#e2e8f0" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${completion * 2.64} 264`}
                className="transition-all duration-700"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#33a1ff" />
                  <stop offset="100%" stopColor="#136be1" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute text-2xl font-bold text-slate-900">
              {completion}%
            </span>
          </div>
          <p className="text-center text-sm text-slate-600">
            {completion === 100
              ? "Your profile is complete!"
              : "Add more details to strengthen your profile."}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Recent activity
          </h2>
          {activities.length === 0 ? (
            <p className="text-sm text-slate-500">No recent activity yet.</p>
          ) : (
            <ul className="space-y-3">
              {activities.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-3"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100">
                    <svg className="h-4 w-4 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.action}</p>
                    <p className="text-xs text-slate-500">{formatDate(item.timestamp)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* About */}
      {profile.summary && (
        <SectionCard title="About">
          <p className="leading-relaxed text-slate-700">{profile.summary}</p>
        </SectionCard>
      )}

      {/* Skills */}
      {profile.skills.length > 0 && (
        <SectionCard title="Skills">
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-800 transition hover:bg-brand-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Experience - Timeline */}
      {profile.experience.length > 0 && (
        <SectionCard title="Experience">
          <div className="relative space-y-0">
            {profile.experience.map((exp, i) => (
              <div key={i} className="relative flex gap-4 pb-8 last:pb-0">
                {i < profile.experience.length - 1 && (
                  <div className="absolute left-[11px] top-6 h-full w-0.5 bg-slate-200" />
                )}
                <div className="relative z-10 mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full border-4 border-white bg-brand-500 shadow-sm" />
                <div className="flex-1 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-brand-200 hover:bg-brand-50/30">
                  <p className="font-semibold text-slate-900">{exp.role}</p>
                  <p className="text-brand-600">{exp.company}</p>
                  {(exp.startDate || exp.endDate) && (
                    <p className="mt-1 text-sm text-slate-500">
                      {exp.startDate}
                      {exp.endDate && ` — ${exp.endDate}`}
                    </p>
                  )}
                  {exp.description && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {exp.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Projects - Cards */}
      {profile.projects.length > 0 && (
        <SectionCard title="Projects">
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.projects.map((proj, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-brand-200 hover:shadow-sm"
              >
                <div className="mb-2 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-100">
                    <svg className="h-5 w-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                    </svg>
                  </div>
                  <p className="font-semibold text-slate-900">{proj.name}</p>
                </div>
                {proj.description && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Education - Cards */}
      {profile.education.length > 0 && (
        <SectionCard title="Education">
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.education.map((edu, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-brand-200 hover:shadow-sm"
              >
                <p className="font-semibold text-slate-900">{edu.degree}</p>
                <p className="text-slate-600">{edu.institution}</p>
                {edu.field && (
                  <p className="mt-1 text-sm text-slate-500">{edu.field}</p>
                )}
                {(edu.startYear || edu.endYear) && (
                  <p className="mt-2 text-sm text-slate-400">
                    {edu.startYear}
                    {edu.endYear && edu.endYear !== edu.startYear
                      ? ` — ${edu.endYear}`
                      : ""}
                  </p>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Certifications */}
      {profile.certifications.length > 0 && (
        <SectionCard title="Certifications">
          <div className="grid gap-4 sm:grid-cols-2">
            {profile.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-4 transition hover:border-brand-200"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                  <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M18.75 4.236c.982.143 1.954.317 2.916.52M18.75 4.236V4.5c0 2.108-.966 3.99-2.48 5.228m0 0a6.023 6.023 0 01-1.77.853m-12.48 0a6.023 6.023 0 01-1.77-.853" />
                  </svg>
                </div>
                <p className="font-medium text-slate-900">{cert}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {/* Languages */}
      {profile.languages.length > 0 && (
        <SectionCard title="Languages">
          <div className="flex flex-wrap gap-2">
            {profile.languages.map((lang) => (
              <span
                key={lang}
                className="rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-sm font-medium text-slate-700"
              >
                {lang}
              </span>
            ))}
          </div>
        </SectionCard>
      )}
    </div>
  );
}
