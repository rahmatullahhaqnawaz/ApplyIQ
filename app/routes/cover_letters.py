from flask import Blueprint, request

from app.db import db
from app.models.application import Application
from app.models.cover_letter import CoverLetterDraft
from app.services.cover_letter_service import generate_cover_letter
from app.services.cover_letter_service import revise_cover_letter
from app.utils.responses import error_response
from app.utils.responses import success_response


cover_letters_bp = Blueprint("cover_letters", __name__, url_prefix="/applications")


@cover_letters_bp.get("/<int:application_id>/cover-letters")
def list_cover_letters(application_id):
    application = _get_application(application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    drafts = CoverLetterDraft.query.filter_by(application_id=application.id).order_by(
        CoverLetterDraft.version.desc()
    )
    return success_response({"cover_letters": [_draft_response(draft) for draft in drafts]})


@cover_letters_bp.post("/<int:application_id>/cover-letters")
def create_cover_letter(application_id):
    application = _get_application(application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    data = request.get_json(silent=True) or {}
    content = generate_cover_letter(
        application=application,
        job=application.job,
        instruction=data.get("instruction"),
    )
    draft = _save_draft(
        application=application,
        content=content,
        prompt=data.get("instruction"),
        source="generated",
    )

    return success_response({"cover_letter": _draft_response(draft)}, status_code=201)


@cover_letters_bp.post("/<int:application_id>/cover-letters/<int:draft_id>/revise")
def revise_cover_letter_draft(application_id, draft_id):
    application = _get_application(application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    draft = _get_draft(application.id, draft_id)
    if not draft:
        return error_response("Cover letter draft not found.", status_code=404)

    data = request.get_json(silent=True) or {}
    instruction = data.get("instruction")
    if not instruction:
        return error_response("instruction is required.", status_code=400)

    content = revise_cover_letter(
        application=application,
        job=application.job,
        current_draft=draft.content,
        instruction=instruction,
    )
    new_draft = _save_draft(
        application=application,
        content=content,
        prompt=instruction,
        source="ai_revision",
    )

    return success_response({"cover_letter": _draft_response(new_draft)}, status_code=201)


@cover_letters_bp.post("/<int:application_id>/cover-letters/<int:draft_id>/edit")
def save_manual_cover_letter_edit(application_id, draft_id):
    application = _get_application(application_id)
    if not application:
        return error_response("Application not found.", status_code=404)

    draft = _get_draft(application.id, draft_id)
    if not draft:
        return error_response("Cover letter draft not found.", status_code=404)

    data = request.get_json(silent=True) or {}
    content = data.get("content")
    if not content:
        return error_response("content is required.", status_code=400)

    new_draft = _save_draft(
        application=application,
        content=content,
        prompt=data.get("note"),
        source="manual_edit",
    )

    return success_response({"cover_letter": _draft_response(new_draft)}, status_code=201)


def _get_application(application_id):
    return db.session.get(Application, application_id)


def _get_draft(application_id, draft_id):
    return CoverLetterDraft.query.filter_by(
        id=draft_id,
        application_id=application_id,
    ).first()


def _save_draft(application, content, prompt=None, source="generated"):
    version = _next_version(application.id)
    draft = CoverLetterDraft(
        application_id=application.id,
        version=version,
        content=content,
        prompt=prompt,
        source=source,
    )

    application.cover_letter = content
    application.cover_letter_version = version

    db.session.add(draft)
    db.session.commit()

    return draft


def _next_version(application_id):
    latest_draft = CoverLetterDraft.query.filter_by(application_id=application_id).order_by(
        CoverLetterDraft.version.desc()
    ).first()
    if not latest_draft:
        return 1
    return latest_draft.version + 1


def _draft_response(draft):
    return {
        "id": draft.id,
        "application_id": draft.application_id,
        "version": draft.version,
        "content": draft.content,
        "prompt": draft.prompt,
        "source": draft.source,
        "created_at": draft.created_at.isoformat(),
        "updated_at": draft.updated_at.isoformat(),
    }
