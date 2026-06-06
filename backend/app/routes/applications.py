from datetime import date

from flask import Blueprint, request

from app.db import db
from app.models.application import Application
from app.models.cover_letter import CoverLetterDraft
from app.models.job import Job
from app.services.match_service import analyze_match
from app.utils.responses import error_response
from app.utils.responses import success_response


applications_bp = Blueprint("applications", __name__, url_prefix="/applications")


@applications_bp.get("/")
def list_applications():
    applications = Application.query.order_by(Application.updated_at.desc()).all()
    return success_response(
        {"applications": [_application_summary(application) for application in applications]}
    )


@applications_bp.get("/<int:application_id>")
def get_application(application_id):
    application = db.session.get(Application, application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    return success_response({"application": _application_detail(application)})


@applications_bp.post("/")
def create_application():
    data = request.get_json(silent=True) or {}
    candidate_name = data.get("candidate_name")

    if not candidate_name:
        return error_response("candidate_name is required.", status_code=400)

    job = _create_job_from_payload(data)
    try:
        report = _build_compatibility_report(data)
    except ValueError as exc:
        return error_response(str(exc), status_code=400)
    if report and report.get("deadline"):
        job.deadline = _parse_iso_date(report["deadline"])

    application = Application(
        candidate_name=candidate_name,
        resume_text=data.get("resume_text"),
        status=data.get("status", "draft"),
        compatibility_report=report,
        cover_letter=data.get("cover_letter"),
        notes=data.get("notes"),
        job=job,
    )
    _attach_initial_cover_letter(application, data.get("cover_letter"))

    db.session.add(application)
    db.session.commit()

    return success_response({"application": _application_detail(application)}, status_code=201)


@applications_bp.patch("/<int:application_id>/follow-up")
def update_application_follow_up(application_id):
    application = db.session.get(Application, application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    data = request.get_json(silent=True) or {}
    if "status" in data:
        application.status = data["status"]
    if "notes" in data:
        application.notes = data["notes"]
    if "resume_text" in data:
        application.resume_text = data["resume_text"]
    if "cover_letter" in data:
        if application.cover_letter != data["cover_letter"]:
            application.cover_letter_version += 1
        application.cover_letter = data["cover_letter"]

    _update_job_from_payload(application.job, data)

    if _should_rebuild_report(data):
        try:
            report = _build_compatibility_report(data, application)
        except ValueError as exc:
            return error_response(str(exc), status_code=400)
        application.compatibility_report = report
        if report and report.get("deadline") and application.job:
            application.job.deadline = _parse_iso_date(report["deadline"])

    db.session.commit()

    return success_response({"application": _application_detail(application)})


def _create_job_from_payload(data):
    return Job(
        title=data.get("job_title", "Untitled Job"),
        description=data.get("job_description"),
        source_url=data.get("job_url"),
    )


def _attach_initial_cover_letter(application, content):
    if not content:
        return

    application.cover_letter_version = 1
    application.cover_letter_drafts.append(
        CoverLetterDraft(
            version=1,
            content=content,
            source="manual_edit",
        )
    )


def _update_job_from_payload(job, data):
    if not job:
        return
    if "job_title" in data:
        job.title = data["job_title"]
    if "job_description" in data:
        job.description = data["job_description"]
    if "job_url" in data:
        job.source_url = data["job_url"]


def _build_compatibility_report(data, application=None):
    existing_job = application.job if application else None
    job_description = data.get("job_description") or (
        existing_job.description if existing_job else None
    )
    job_url = data.get("job_url") or (existing_job.source_url if existing_job else None)
    user_profile = data.get("user_profile")

    if not user_profile and data.get("resume_text"):
        user_profile = {"skills": data["resume_text"], "experience": {}}
    if not user_profile and application:
        user_profile = {"skills": application.resume_text or "", "experience": {}}
    if not user_profile or not (job_description or job_url):
        return None

    return analyze_match(
        user_profile=user_profile,
        job_description=job_description,
        job_url=job_url,
    )


def _should_rebuild_report(data):
    return any(
        key in data
        for key in ["user_profile", "resume_text", "job_description", "job_url"]
    )


def _application_summary(application):
    report = application.compatibility_report or {}
    job = application.job
    latest_draft = _latest_cover_letter_draft(application.id)

    return {
        "id": application.id,
        "candidate_name": application.candidate_name,
        "job_title": job.title if job else None,
        "company": None,
        "status": application.status,
        "total_score": report.get("total_score"),
        "deadline": job.deadline.isoformat() if job and job.deadline else None,
        "has_cover_letter": bool(application.cover_letter),
        "cover_letter_version": application.cover_letter_version,
        "latest_cover_letter": _cover_letter_summary(latest_draft),
        "updated_at": application.updated_at.isoformat(),
    }


def _application_detail(application):
    job = application.job

    return {
        **_application_summary(application),
        "resume_text": application.resume_text,
        "notes": application.notes,
        "job": {
            "id": job.id,
            "title": job.title,
            "description": job.description,
            "source_url": job.source_url,
            "deadline": job.deadline.isoformat() if job.deadline else None,
        }
        if job
        else None,
        "compatibility_report": application.compatibility_report,
        "cover_letter": application.cover_letter,
        "cover_letters": [
            _cover_letter_detail(draft)
            for draft in CoverLetterDraft.query.filter_by(
                application_id=application.id
            ).order_by(CoverLetterDraft.version.desc())
        ],
        "created_at": application.created_at.isoformat(),
    }


def _parse_iso_date(value):
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def _latest_cover_letter_draft(application_id):
    return CoverLetterDraft.query.filter_by(application_id=application_id).order_by(
        CoverLetterDraft.version.desc()
    ).first()


def _cover_letter_summary(draft):
    if not draft:
        return None
    return {
        "id": draft.id,
        "version": draft.version,
        "source": draft.source,
        "updated_at": draft.updated_at.isoformat(),
    }


def _cover_letter_detail(draft):
    return {
        **_cover_letter_summary(draft),
        "content": draft.content,
        "prompt": draft.prompt,
        "created_at": draft.created_at.isoformat(),
    }
