from flask import Blueprint

from app.utils.responses import success_response


jobs_bp = Blueprint("jobs", __name__, url_prefix="/jobs")


@jobs_bp.get("/")
def list_jobs():
    return success_response({"jobs": []})
