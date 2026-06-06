"use client";

import { TagList } from "@/components/ui/TagList";
import type {
  Education,
  Experience,
  ExtractedProfile,
  Project,
} from "@/types/profile";

interface ExtractedFieldsFormProps {
  profile: ExtractedProfile;
  onChange: (profile: ExtractedProfile) => void;
  errors?: Record<string, string>;
}

function Field({
  label,
  value,
  onChange,
  multiline = false,
  required = false,
  error,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  required?: boolean;
  error?: string;
  type?: string;
}) {
  const className = `w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 transition focus:outline-none focus:ring-2 ${
    error
      ? "border-red-300 focus:border-red-500 focus:ring-red-500/20"
      : "border-slate-300 focus:border-brand-500 focus:ring-brand-500/20"
  }`;

  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {multiline ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={className}
        />
      )}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function ExtractedFieldsForm({
  profile,
  onChange,
  errors = {},
}: ExtractedFieldsFormProps) {
  const update = (partial: Partial<ExtractedProfile>) =>
    onChange({ ...profile, ...partial });

  function addEducation() {
    const newEdu: Education = {
      institution: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
    };
    update({ education: [...profile.education, newEdu] });
  }

  function removeEducation(index: number) {
    update({ education: profile.education.filter((_, i) => i !== index) });
  }

  function addExperience() {
    const newExp: Experience = {
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    update({ experience: [...profile.experience, newExp] });
  }

  function removeExperience(index: number) {
    update({ experience: profile.experience.filter((_, i) => i !== index) });
  }

  function addProject() {
    const newProject: Project = { name: "", description: "" };
    update({ projects: [...profile.projects, newProject] });
  }

  function removeProject(index: number) {
    update({ projects: profile.projects.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-10">
      <section>
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Personal Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Full name"
            value={profile.fullName}
            onChange={(v) => update({ fullName: v })}
            required
            error={errors.fullName}
          />
          <Field
            label="Email"
            value={profile.email}
            onChange={(v) => update({ email: v })}
            type="email"
            required
            error={errors.email}
          />
          <Field
            label="Phone"
            value={profile.phone}
            onChange={(v) => update({ phone: v })}
            type="tel"
            error={errors.phone}
          />
          <Field
            label="Location"
            value={profile.location}
            onChange={(v) => update({ location: v })}
          />
          <div className="sm:col-span-2">
            <Field
              label="Professional title"
              value={profile.professionalTitle}
              onChange={(v) => update({ professionalTitle: v })}
              required
              error={errors.professionalTitle}
            />
          </div>
          <div className="sm:col-span-2">
            <Field
              label="Professional summary"
              value={profile.summary}
              onChange={(v) => update({ summary: v })}
              multiline
            />
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Skills</h3>
        </div>
        <TagList
          items={profile.skills}
          onChange={(skills) => update({ skills })}
          label=""
          placeholder="Add a skill…"
        />
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Education</h3>
          <button
            type="button"
            onClick={addEducation}
            className="text-sm font-medium text-brand-600 transition hover:text-brand-700"
          >
            + Add education
          </button>
        </div>
        {profile.education.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No education entries. Click &quot;Add education&quot; to add one.
          </p>
        ) : (
          <div className="space-y-4">
            {profile.education.map((edu, i) => (
              <div
                key={i}
                className="relative rounded-xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <button
                  type="button"
                  onClick={() => removeEducation(i)}
                  className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
                  aria-label="Remove education entry"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Institution"
                    value={edu.institution}
                    onChange={(v) => {
                      const education = [...profile.education];
                      education[i] = { ...edu, institution: v };
                      update({ education });
                    }}
                  />
                  <Field
                    label="Degree"
                    value={edu.degree}
                    onChange={(v) => {
                      const education = [...profile.education];
                      education[i] = { ...edu, degree: v };
                      update({ education });
                    }}
                  />
                  <Field
                    label="Field of study"
                    value={edu.field}
                    onChange={(v) => {
                      const education = [...profile.education];
                      education[i] = { ...edu, field: v };
                      update({ education });
                    }}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Field
                      label="Start year"
                      value={edu.startYear}
                      onChange={(v) => {
                        const education = [...profile.education];
                        education[i] = { ...edu, startYear: v };
                        update({ education });
                      }}
                    />
                    <Field
                      label="End year"
                      value={edu.endYear}
                      onChange={(v) => {
                        const education = [...profile.education];
                        education[i] = { ...edu, endYear: v };
                        update({ education });
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Experience</h3>
          <button
            type="button"
            onClick={addExperience}
            className="text-sm font-medium text-brand-600 transition hover:text-brand-700"
          >
            + Add experience
          </button>
        </div>
        {profile.experience.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No experience entries. Click &quot;Add experience&quot; to add one.
          </p>
        ) : (
          <div className="space-y-4">
            {profile.experience.map((exp, i) => (
              <div
                key={i}
                className="relative rounded-xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <button
                  type="button"
                  onClick={() => removeExperience(i)}
                  className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
                  aria-label="Remove experience entry"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Role"
                    value={exp.role}
                    onChange={(v) => {
                      const experience = [...profile.experience];
                      experience[i] = { ...exp, role: v };
                      update({ experience });
                    }}
                  />
                  <Field
                    label="Company"
                    value={exp.company}
                    onChange={(v) => {
                      const experience = [...profile.experience];
                      experience[i] = { ...exp, company: v };
                      update({ experience });
                    }}
                  />
                  <Field
                    label="Start date"
                    value={exp.startDate}
                    onChange={(v) => {
                      const experience = [...profile.experience];
                      experience[i] = { ...exp, startDate: v };
                      update({ experience });
                    }}
                  />
                  <Field
                    label="End date"
                    value={exp.endDate}
                    onChange={(v) => {
                      const experience = [...profile.experience];
                      experience[i] = { ...exp, endDate: v };
                      update({ experience });
                    }}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Description"
                      value={exp.description}
                      onChange={(v) => {
                        const experience = [...profile.experience];
                        experience[i] = { ...exp, description: v };
                        update({ experience });
                      }}
                      multiline
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Projects</h3>
          <button
            type="button"
            onClick={addProject}
            className="text-sm font-medium text-brand-600 transition hover:text-brand-700"
          >
            + Add project
          </button>
        </div>
        {profile.projects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
            No projects yet. Click &quot;Add project&quot; to add one.
          </p>
        ) : (
          <div className="space-y-4">
            {profile.projects.map((proj, i) => (
              <div
                key={i}
                className="relative rounded-xl border border-slate-200 bg-slate-50/80 p-4"
              >
                <button
                  type="button"
                  onClick={() => removeProject(i)}
                  className="absolute right-3 top-3 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-600"
                  aria-label="Remove project entry"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="grid gap-3">
                  <Field
                    label="Project name"
                    value={proj.name}
                    onChange={(v) => {
                      const projects = [...profile.projects];
                      projects[i] = { ...proj, name: v };
                      update({ projects });
                    }}
                  />
                  <Field
                    label="Description"
                    value={proj.description}
                    onChange={(v) => {
                      const projects = [...profile.projects];
                      projects[i] = { ...proj, description: v };
                      update({ projects });
                    }}
                    multiline
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Certifications</h3>
        <TagList
          items={profile.certifications}
          onChange={(certifications) => update({ certifications })}
          label=""
          placeholder="Add a certification…"
        />
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-slate-900">Languages</h3>
        <TagList
          items={profile.languages}
          onChange={(languages) => update({ languages })}
          label=""
          placeholder="Add a language…"
          tagColor="slate"
        />
      </section>
    </div>
  );
}
