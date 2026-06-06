import type { ExtractedProfile } from "@/types/profile";

export const MOCK_EXTRACTED_PROFILE: ExtractedProfile = {
  fullName: "John Smith",
  email: "john@example.com",
  phone: "+49 123 456789",
  location: "Berlin, Germany",
  professionalTitle: "Frontend Developer",
  summary:
    "Passionate frontend developer with 4+ years of experience building modern web applications. Skilled in React, Next.js, and TypeScript with a focus on performance and user experience.",
  education: [
    {
      institution: "Technical University of Berlin",
      degree: "BSc Computer Science",
      field: "Computer Science",
      startYear: "2016",
      endYear: "2020",
    },
  ],
  experience: [
    {
      company: "TechCorp GmbH",
      role: "Frontend Developer",
      startDate: "2022",
      endDate: "Present",
      description:
        "Led development of customer-facing dashboards using React and Next.js. Improved page load times by 40%.",
    },
    {
      company: "StartupHub",
      role: "Software Engineer",
      startDate: "2020",
      endDate: "2022",
      description:
        "Built and maintained full-stack features for a SaaS platform serving 10,000+ users.",
    },
  ],
  skills: ["React", "Next.js", "TypeScript", "Python"],
  projects: [
    {
      name: "Portfolio Website",
      description:
        "A personal portfolio built with Next.js and Tailwind CSS, featuring a CMS-driven blog and dark mode.",
    },
    {
      name: "Task Manager",
      description:
        "A full-stack task management app with drag-and-drop boards, real-time sync, and team collaboration.",
    },
  ],
  certifications: ["AWS Cloud Practitioner"],
  languages: ["English", "German"],
};
