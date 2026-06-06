from flask import Blueprint, request

from app.services.match_service import analyze_match
from app.utils.responses import error_response
from app.utils.responses import success_response


analysis_bp = Blueprint("analysis", __name__, url_prefix="/analysis")


@analysis_bp.get("/")
def get_analysis():
    return success_response({"analysis": None})


@analysis_bp.post("/match")
def match_profile_to_job():
    data = request.get_json(silent=True) or {}
    user_profile = data.get("user_profile")
    job_description = data.get("job_description")
    job_url = data.get("job_url")

    if not isinstance(user_profile, dict):
        return error_response("user_profile is required.", status_code=400)
    if not job_description and not job_url:
        return error_response("job_description or job_url is required.", status_code=400)

    try:
        result = analyze_match(
            user_profile=user_profile,
            job_description=job_description,
            job_url=job_url,
        )
    except ValueError as exc:
        return error_response(str(exc), status_code=400)

    return success_response(result)
