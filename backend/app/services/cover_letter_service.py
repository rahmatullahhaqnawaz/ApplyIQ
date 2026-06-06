import json
import os
from urllib.error import URLError
from urllib.request import Request, urlopen


DEFAULT_CHAT_COMPLETIONS_URL = "https://api.openai.com/v1/chat/completions"
DEFAULT_MODEL = "gpt-4o-mini"


def generate_cover_letter(application, job, instruction=None):
    prompt = _build_generation_prompt(application, job, instruction)
    ai_text = _call_llm(prompt)
    if ai_text:
        return ai_text
    return _fallback_cover_letter(application, job, instruction)


def revise_cover_letter(application, job, current_draft, instruction):
    prompt = _build_revision_prompt(application, job, current_draft, instruction)
    ai_text = _call_llm(prompt)
    if ai_text:
        return ai_text
    return _fallback_revision(current_draft, instruction)


def _call_llm(prompt):
    api_key = os.getenv("LLM_API_KEY") or os.getenv("OPENAI_API_KEY")
    if not api_key:
        return None

    payload = {
        "model": os.getenv("LLM_MODEL") or os.getenv("OPENAI_MODEL", DEFAULT_MODEL),
        "messages": [
            {
                "role": "system",
                "content": (
                    "You write concise, specific cover letters. Keep the tone professional, "
                    "avoid exaggeration, and use only details provided by the user."
                ),
            },
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.4,
    }

    request = Request(
        os.getenv("LLM_CHAT_COMPLETIONS_URL", DEFAULT_CHAT_COMPLETIONS_URL),
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urlopen(request, timeout=30) as response:
            data = json.loads(response.read().decode("utf-8"))
        return data["choices"][0]["message"]["content"].strip()
    except (OSError, URLError, TimeoutError, ValueError, KeyError):
        return None


def _build_generation_prompt(application, job, instruction=None):
    report = application.compatibility_report or {}
    matched_skills = ", ".join(report.get("skills", {}).get("matched", [])) or "not specified"
    missing_skills = ", ".join(report.get("skills", {}).get("missing", [])) or "none listed"

    return f"""
Write cover letter draft {application.cover_letter_version + 1}.

Candidate name: {application.candidate_name}
Job title: {getattr(job, "title", "the role")}
Job description: {getattr(job, "description", "") or "Not provided"}
Candidate CV/profile text: {application.resume_text or "Not provided"}
Compatibility score: {report.get("total_score", "Not calculated")}
Matched skills: {matched_skills}
Gaps to avoid overclaiming: {missing_skills}
Extra instruction: {instruction or "No extra instruction"}

Requirements:
- 250 words maximum.
- Clear, direct, and tailored to the role.
- Do not invent experience.
""".strip()


def _build_revision_prompt(application, job, current_draft, instruction):
    return f"""
Revise this cover letter for {application.candidate_name}.

Job title: {getattr(job, "title", "the role")}
Instruction: {instruction}

Current draft:
{current_draft}

Return only the revised cover letter.
""".strip()


def _fallback_cover_letter(application, job, instruction=None):
    report = application.compatibility_report or {}
    matched_skills = report.get("skills", {}).get("matched", [])
    skill_sentence = (
        f"My background includes {', '.join(matched_skills[:5])}."
        if matched_skills
        else "My background aligns with several parts of the role."
    )

    extra_sentence = f" I also considered this instruction: {instruction}." if instruction else ""

    return (
        f"Dear Hiring Team,\n\n"
        f"I am writing to express my interest in the {getattr(job, 'title', 'role')} position. "
        f"{skill_sentence} I am interested in this opportunity because it matches the type of "
        f"work I want to contribute to and grow in.{extra_sentence}\n\n"
        f"I would welcome the chance to discuss how my profile can support your team.\n\n"
        f"Sincerely,\n"
        f"{application.candidate_name}"
    )


def _fallback_revision(current_draft, instruction):
    return f"{current_draft}\n\nRevision note applied: {instruction}"
