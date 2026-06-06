import type { UserProfile } from "@/types/profile";

export function ProfileSummary({ profile }: { profile: UserProfile }) {
  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-bold text-slate-900">{profile.fullName}</h1>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-slate-600">
          {profile.email && <span>{profile.email}</span>}
          {profile.phone && <span>{profile.phone}</span>}
          {profile.location && <span>{profile.location}</span>}
        </div>
        {profile.summary && (
          <p className="mt-4 leading-relaxed text-slate-700">{profile.summary}</p>
        )}
      </header>

      {profile.education.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Education</h2>
          <ul className="space-y-4">
            {profile.education.map((edu, i) => (
              <li
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="font-medium text-slate-900">{edu.institution}</p>
                <p className="text-slate-600">
                  {[edu.degree, edu.field].filter(Boolean).join(" — ")}
                </p>
                {(edu.startYear || edu.endYear) && (
                  <p className="mt-1 text-sm text-slate-500">
                    {edu.startYear}
                    {edu.endYear && edu.endYear !== edu.startYear
                      ? ` – ${edu.endYear}`
                      : ""}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {profile.experience.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-slate-900">Experience</h2>
          <ul className="space-y-4">
            {profile.experience.map((exp, i) => (
              <li
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="font-medium text-slate-900">{exp.role}</p>
                <p className="text-slate-600">{exp.company}</p>
                {exp.description && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {exp.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(profile.skills.length > 0 || profile.languages.length > 0) && (
        <section className="grid gap-6 sm:grid-cols-2">
          {profile.skills.length > 0 && (
            <div>
              <h2 className="mb-3 text-xl font-semibold text-slate-900">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {profile.languages.length > 0 && (
            <div>
              <h2 className="mb-3 text-xl font-semibold text-slate-900">
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
