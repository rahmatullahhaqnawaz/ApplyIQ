from collections import Counter
from urllib.parse import quote_plus

from app.services.match_service import SKILL_KEYWORDS


DEFAULT_LOCATION = "Germany"
JOB_BOARDS = {
    "LinkedIn": "https://www.linkedin.com/jobs/search/?keywords={query}&location={location}",
    "Indeed": "https://de.indeed.com/jobs?q={query}&l={location}",
    "StepStone": "https://www.stepstone.de/jobs/{dash_query}/in-{raw_location}",
    "JobTeaser": "https://www.jobteaser.com/en/job-offers?search={query}",
    "Arbeitsagentur": "https://www.arbeitsagentur.de/jobsuche/suche?was={query}&wo={location}",
}


def build_job_suggestions(user_profile=None, applications=None, location=None, limit=5):
    user_profile = user_profile or {}
    applications = applications or []
    location = location or user_profile.get("location") or DEFAULT_LOCATION

    keyword_counts = Counter()
    source_signals = []

    _add_profile_signals(keyword_counts, source_signals, user_profile)
    _add_application_signals(keyword_counts, source_signals, applications)

    queries = _build_queries(keyword_counts, user_profile, limit)
    suggestions = [
        {
            "query": query,
            "location": location,
            "reason": _build_reason(query, source_signals),
            "sources": _build_source_links(query, location),
        }
        for query in queries
    ]

    return {
        "search_profile": {
            "domain": user_profile.get("domain"),
            "work_type": user_profile.get("work_type"),
            "location": location,
            "keywords": [keyword for keyword, _count in keyword_counts.most_common(10)],
            "source_signals": source_signals[:8],
        },
        "suggestions": suggestions,
    }


def _add_profile_signals(keyword_counts, source_signals, user_profile):
    for field in ["domain", "work_type"]:
        value = user_profile.get(field)
        if value:
            _add_keyword(keyword_counts, value, 3)
            source_signals.append(f"profile {field}: {value}")

    for title in user_profile.get("preferred_titles", []):
        _add_keyword(keyword_counts, title, 4)
        source_signals.append(f"preferred title: {title}")

    for skill in _normalize_skills(user_profile.get("skills", [])):
        _add_keyword(keyword_counts, skill, 2)
        source_signals.append(f"profile skill: {skill}")


def _add_application_signals(keyword_counts, source_signals, applications):
    for application in applications:
        job = getattr(application, "job", None)
        if job and job.title:
            _add_keyword(keyword_counts, job.title, 4)
            source_signals.append(f"previous application: {job.title}")

        report = application.compatibility_report or {}
        matched_skills = report.get("skills", {}).get("matched", [])
        for skill in matched_skills:
            _add_keyword(keyword_counts, skill, 2)


def _build_queries(keyword_counts, user_profile, limit):
    preferred_titles = [
        title.strip()
        for title in user_profile.get("preferred_titles", [])
        if str(title).strip()
    ]
    queries = preferred_titles[:]

    work_type = user_profile.get("work_type")
    domain = user_profile.get("domain")
    top_keywords = [keyword for keyword, _count in keyword_counts.most_common(8)]

    if domain and work_type:
        queries.append(f"{domain} {work_type}")
    elif domain:
        queries.append(str(domain))
    elif work_type:
        queries.append(str(work_type))

    for keyword in top_keywords:
        if keyword not in queries:
            queries.append(keyword)

    if not queries:
        queries.append("software developer")

    return _dedupe(queries)[:limit]


def _build_source_links(query, location):
    encoded_query = quote_plus(query)
    encoded_location = quote_plus(location)
    raw_location = str(location).replace(" ", "-")
    dash_query = str(query).replace(" ", "-")

    return [
        {
            "name": name,
            "url": template.format(
                query=encoded_query,
                location=encoded_location,
                dash_query=dash_query,
                raw_location=raw_location,
            ),
        }
        for name, template in JOB_BOARDS.items()
    ]


def _build_reason(query, source_signals):
    if source_signals:
        return f"Suggested from your CV profile and recent applications for '{query}'."
    return f"Suggested as a starting search for '{query}'."


def _normalize_skills(skills):
    if isinstance(skills, str):
        text = skills.lower()
        return [skill for skill in SKILL_KEYWORDS if skill in text]
    return [str(skill).lower().strip() for skill in skills if str(skill).strip()]


def _add_keyword(keyword_counts, keyword, weight):
    normalized_keyword = str(keyword).lower().strip()
    if normalized_keyword:
        keyword_counts[normalized_keyword] += weight


def _dedupe(values):
    seen = set()
    deduped = []
    for value in values:
        normalized_value = str(value).lower().strip()
        if normalized_value and normalized_value not in seen:
            seen.add(normalized_value)
            deduped.append(str(value).strip())
    return deduped
