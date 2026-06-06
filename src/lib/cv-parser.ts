import type { ExtractedProfile } from "@/types/profile";

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const PHONE_REGEX =
  /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{2,4}\)?[\s.-]?)?\d{3,4}[\s.-]?\d{3,4}/g;

const SECTION_KEYWORDS = {
  education: [
    "education",
    "academic",
    "university",
    "studium",
    "ausbildung",
    "qualification",
  ],
  experience: [
    "experience",
    "employment",
    "work history",
    "berufserfahrung",
    "internship",
    "praktikum",
  ],
  skills: ["skills", "technical", "competencies", "fähigkeiten", "kenntnisse"],
  languages: ["languages", "sprachen", "language skills"],
  summary: ["summary", "profile", "about", "über mich", "objective"],
};

function normalizeLine(line: string): string {
  return line.replace(/\s+/g, " ").trim();
}

function findSectionLines(text: string, keywords: string[]): string[] {
  const lines = text.split(/\r?\n/).map(normalizeLine).filter(Boolean);
  const lowerKeywords = keywords.map((k) => k.toLowerCase());

  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const lower = lines[i].toLowerCase();
    if (lowerKeywords.some((kw) => lower.includes(kw))) {
      start = i + 1;
      break;
    }
  }

  if (start === -1) return [];

  const sectionLines: string[] = [];
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    const lower = line.toLowerCase();
    const isNextSection = Object.values(SECTION_KEYWORDS)
      .flat()
      .some((kw) => lower === kw || (lower.length < 40 && lower.includes(kw)));

    if (isNextSection && sectionLines.length > 0) break;
    sectionLines.push(line);
    if (sectionLines.length >= 12) break;
  }

  return sectionLines;
}

function extractName(lines: string[], email: string): string {
  for (const line of lines.slice(0, 8)) {
    if (line.length < 3 || line.length > 60) continue;
    if (EMAIL_REGEX.test(line)) continue;
    if (PHONE_REGEX.test(line)) continue;
    if (/@|http|www\.|linkedin/i.test(line)) continue;
    if (/^\d/.test(line)) continue;
    if (/[A-Z][a-z]+ [A-Z][a-z]+/.test(line)) return line;
    if (/^[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+$/.test(line)) return line;
  }
  return "";
}

function extractListItems(lines: string[]): string[] {
  return lines
    .flatMap((line) => line.split(/[,;•|]/))
    .map((item) => item.replace(/^[-*•]\s*/, "").trim())
    .filter((item) => item.length > 1 && item.length < 80);
}

function parseEducation(lines: string[]) {
  if (lines.length === 0) return [];

  const chunks: string[][] = [];
  let current: string[] = [];

  for (const line of lines) {
    if (/^\d{4}/.test(line) || /b\.?sc|m\.?sc|bachelor|master|phd|diploma/i.test(line)) {
      if (current.length) chunks.push(current);
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length) chunks.push(current);

  return chunks.slice(0, 4).map((chunk) => {
    const joined = chunk.join(" ");
    const years = joined.match(/\b(19|20)\d{2}\b/g) ?? [];
    return {
      institution: chunk[0] ?? "",
      degree: chunk[1] ?? "",
      field: chunk[2] ?? "",
      startYear: years[0] ?? "",
      endYear: years[1] ?? years[0] ?? "",
    };
  });
}

function parseExperience(lines: string[]) {
  if (lines.length === 0) return [];

  const chunks: string[][] = [];
  let current: string[] = [];

  for (const line of lines) {
    if (
      /intern|engineer|developer|analyst|manager|consultant|assistant/i.test(line) &&
      current.length > 0
    ) {
      chunks.push(current);
      current = [line];
    } else {
      current.push(line);
    }
  }
  if (current.length) chunks.push(current);

  return chunks.slice(0, 5).map((chunk) => ({
    company: chunk[0] ?? "",
    role: chunk[1] ?? "",
    startDate: "",
    endDate: "",
    description: chunk.slice(2).join(" "),
  }));
}

export function parseCvText(rawText: string): ExtractedProfile {
  const text = rawText.replace(/\u0000/g, " ").trim();
  const lines = text.split(/\r?\n/).map(normalizeLine).filter(Boolean);

  const emails = text.match(EMAIL_REGEX) ?? [];
  const phones = text.match(PHONE_REGEX) ?? [];

  const educationLines = findSectionLines(text, SECTION_KEYWORDS.education);
  const experienceLines = findSectionLines(text, SECTION_KEYWORDS.experience);
  const skillsLines = findSectionLines(text, SECTION_KEYWORDS.skills);
  const languageLines = findSectionLines(text, SECTION_KEYWORDS.languages);
  const summaryLines = findSectionLines(text, SECTION_KEYWORDS.summary);

  const locationLine = lines.find((line) =>
    /germany|berlin|munich|hamburg|frankfurt|deutschland|, [A-Z]{2}\b/i.test(line),
  );

  const experience = parseExperience(experienceLines);

  return {
    fullName: extractName(lines, emails[0] ?? ""),
    email: emails[0] ?? "",
    phone: phones[0] ?? "",
    location: locationLine ?? "",
    professionalTitle: experience[0]?.role ?? "",
    summary: summaryLines.slice(0, 3).join(" "),
    education: parseEducation(educationLines),
    experience,
    skills: extractListItems(skillsLines).slice(0, 20),
    projects: [],
    certifications: [],
    languages: extractListItems(languageLines).slice(0, 8),
  };
}

export async function extractTextFromFile(
  buffer: Buffer,
  mimeType: string,
  fileName: string,
): Promise<string> {
  const ext = fileName.split(".").pop()?.toLowerCase();

  if (mimeType === "application/pdf" || ext === "pdf") {
    const pdfParse = (await import("pdf-parse")).default;
    const result = await pdfParse(buffer);
    return result.text;
  }

  if (
    mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    ext === "docx"
  ) {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  if (mimeType === "text/plain" || ext === "txt") {
    return buffer.toString("utf-8");
  }

  throw new Error("Unsupported file type. Please upload a PDF, DOCX, or TXT file.");
}
