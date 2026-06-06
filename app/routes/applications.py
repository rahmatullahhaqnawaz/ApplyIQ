from flask import Blueprint

from app.utils.responses import success_response


applications_bp = Blueprint("applications", __name__, url_prefix="/applications")


@applications_bp.get("/")
def list_applications():
    return success_response({"applications": []})
