import re
from datetime import datetime
from html.parser import HTMLParser
from urllib.error import URLError
from urllib.request import Request, urlopen


SKILL_KEYWORDS = {
    "python",
    "flask",
    "django",
    "javascript",
    "typescript",
    "react",
    "node",
    "sql",
    "postgresql",
    "mysql",
    "mongodb",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "git",
    "html",
    "css",
    "rest api",
    "machine learning",
}


class _HTMLTextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        text = data.strip()
        if text:
            self.parts.append(text)

    def get_text(self):
        return " ".join(self.parts)


def calculate_match_score(application, job):
    user_profile = {
        "skills": _extract_skills(getattr(application, "resume_text", "") or ""),
        "experience": {},
    }
    return analyze_match(user_profile, getattr(job, "description", "") or "")


def analyze_match(user_profile, job_description=None, job_url=None):
    job_text = _get_job_text(job_description, job_url)
    required_skills = _extract_skills(job_text)
    required_experience = _extract_required_experience(job_text, required_skills)
    deadline = extract_job_deadline(job_text)

    user_skills = _normalize_skills(user_profile.get("skills", []))
    user_experience = _normalize_experience(user_profile.get("experience", {}))

    matched_skills = sorted(required_skills.intersection(user_skills))
    missing_skills = sorted(required_skills.difference(user_skills))

    skills_score = _percentage(len(matched_skills), len(required_skills))
    experience_items = _score_experience(required_experience, user_experience)
    experience_score = (
        _average([item["score"] for item in experience_items])
        if required_experience
        else None
    )
    total_score = _calculate_total_score(skills_score, experience_score)

    return {
        "total_score": total_score,
        "scores": {
            "skills": skills_score,
            "experience": experience_score,
        },
        "skills": {
            "required": sorted(required_skills),
            "matched": matched_skills,
            "missing": missing_skills,
            "matched_count": len(matched_skills),
            "required_count": len(required_skills),
        },
        "experience": experience_items,
        "deadline": deadline.isoformat() if deadline else None,
        "feedback": _build_feedback(
            total_score,
            matched_skills,
            missing_skills,
            experience_items,
        ),
    }


def extract_job_deadline(job_text):
    normalized_text = _normalize_text(job_text)
    date_patterns = [
        r"(?:deadline|apply by|closing date|closes on|applications close)\D{0,20}(\d{4}-\d{1,2}-\d{1,2})",
        r"(?:deadline|apply by|closing date|closes on|applications close)\D{0,20}(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})",
        r"(?:deadline|apply by|closing date|closes on|applications close)\D{0,20}([a-z]+ \d{1,2},? \d{4})",
        r"(?:deadline|apply by|closing date|closes on|applications close)\D{0,20}(\d{1,2} [a-z]+ \d{4})",
    ]

    for pattern in date_patterns:
        match = re.search(pattern, normalized_text)
        if match:
            parsed_date = _parse_date(match.group(1))
            if parsed_date:
                return parsed_date

    return None


def _get_job_text(job_description=None, job_url=None):
    if job_description:
        return job_description
    if job_url:
        return _fetch_url_text(job_url)
    return ""


def _fetch_url_text(url):
    request = Request(url, headers={"User-Agent": "ApplyIQ/1.0"})
    try:
        with urlopen(request, timeout=10) as response:
            html = response.read().decode("utf-8", errors="ignore")
    except (URLError, TimeoutError, ValueError) as exc:
        raise ValueError("Could not read the job link.") from exc

    parser = _HTMLTextExtractor()
    parser.feed(html)
    return parser.get_text()


def _extract_skills(text):
    normalized_text = _normalize_text(text)
    return {
        skill
        for skill in SKILL_KEYWORDS
        if re.search(rf"\b{re.escape(skill)}\b", normalized_text)
    }


def _extract_required_experience(text, required_skills):
    normalized_text = _normalize_text(text)
    experience = {}

    for skill in required_skills:
        patterns = [
            rf"(\d+)\+?\s*(?:years|yrs)\s+(?:of\s+)?(?:experience\s+)?(?:in|with)\s+{re.escape(skill)}",
            rf"{re.escape(skill)}\D{{0,30}}(\d+)\+?\s*(?:years|yrs)",
        ]
        for pattern in patterns:
            match = re.search(pattern, normalized_text)
            if match:
                experience[skill] = int(match.group(1))
                break

    return experience


def _score_experience(required_experience, user_experience):
    scores = []
    for skill, required_years in sorted(required_experience.items()):
        user_years = user_experience.get(skill, 0)
        score = _percentage(min(user_years, required_years), required_years)
        scores.append(
            {
                "skill": skill,
                "required_years": required_years,
                "user_years": user_years,
                "score": score,
            }
        )
    return scores


def _build_feedback(total_score, matched_skills, missing_skills, experience_items):
    feedback = []

    if total_score >= 80:
        feedback.append("Strong match for this role.")
    elif total_score >= 50:
        feedback.append("Partial match with some gaps to improve.")
    else:
        feedback.append("Low match based on the current profile.")

    if matched_skills:
        feedback.append(f"Matched skills: {', '.join(matched_skills[:5])}.")
    if missing_skills:
        feedback.append(f"Improve or highlight these skills: {', '.join(missing_skills[:5])}.")

    weak_experience = [item for item in experience_items if item["score"] < 70]
    if weak_experience:
        examples = [
            f"{item['skill']} ({item['user_years']}/{item['required_years']} years)"
            for item in weak_experience[:3]
        ]
        feedback.append(f"Experience gap: {', '.join(examples)}.")

    return " ".join(feedback)


def _calculate_total_score(skills_score, experience_score):
    if experience_score is None:
        return skills_score
    return round((skills_score * 0.6) + (experience_score * 0.4))


def _parse_date(value):
    date_formats = [
        "%Y-%m-%d",
        "%d/%m/%Y",
        "%m/%d/%Y",
        "%d-%m-%Y",
        "%m-%d-%Y",
        "%d/%m/%y",
        "%m/%d/%y",
        "%B %d %Y",
        "%B %d, %Y",
        "%d %B %Y",
        "%b %d %Y",
        "%b %d, %Y",
        "%d %b %Y",
    ]

    normalized_value = value.replace(",", "").strip()
    for date_format in date_formats:
        normalized_format = date_format.replace(",", "")
        try:
            return datetime.strptime(normalized_value, normalized_format).date()
        except ValueError:
            continue
    return None


def _normalize_skills(skills):
    if isinstance(skills, str):
        return _extract_skills(skills)
    return {_normalize_text(skill) for skill in skills}


def _normalize_experience(experience):
    return {
        _normalize_text(skill): float(years)
        for skill, years in experience.items()
        if _is_number(years)
    }


def _normalize_text(text):
    return re.sub(r"\s+", " ", str(text).lower()).strip()


def _percentage(value, total):
    if total == 0:
        return 0
    return round((value / total) * 100)


def _average(values, default=0):
    if not values:
        return default
    return round(sum(values) / len(values))


def _is_number(value):
    try:
        float(value)
    except (TypeError, ValueError):
        return False
    return True
