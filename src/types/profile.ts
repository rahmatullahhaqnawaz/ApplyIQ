export interface Education {
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Project {
  name: string;
  description: string;
}

export interface ExtractedProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  professionalTitle: string;
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
  certifications: string[];
  languages: string[];
}

export interface UserProfile extends ExtractedProfile {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActivityItem {
  id: string;
  action: string;
  timestamp: string;
}
