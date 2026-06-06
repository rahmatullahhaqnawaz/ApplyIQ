from flask import Blueprint, request

from app.models.application import Application
from app.services.suggestion_service import build_job_suggestions
from app.utils.responses import success_response


suggestions_bp = Blueprint("suggestions", __name__, url_prefix="/suggestions")


@suggestions_bp.get("/")
def get_suggestions():
    location = request.args.get("location")
    limit = _parse_limit(request.args.get("limit"))
    applications = Application.query.order_by(Application.updated_at.desc()).limit(10).all()

    result = build_job_suggestions(
        applications=applications,
        location=location,
        limit=limit,
    )
    return success_response(result)


@suggestions_bp.post("/")
def create_suggestions():
    data = request.get_json(silent=True) or {}
    user_profile = data.get("user_profile") or {}
    location = data.get("location")
    limit = _parse_limit(data.get("limit"))
    applications = Application.query.order_by(Application.updated_at.desc()).limit(10).all()

    result = build_job_suggestions(
        user_profile=user_profile,
        applications=applications,
        location=location,
        limit=limit,
    )
    return success_response(result)


def _parse_limit(value):
    try:
        limit = int(value)
    except (TypeError, ValueError):
        return 5
    return max(1, min(limit, 10))
