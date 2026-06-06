from flask import Blueprint

from app.utils.responses import success_response


analysis_bp = Blueprint("analysis", __name__, url_prefix="/analysis")


@analysis_bp.get("/")
def get_analysis():
    return success_response({"analysis": None})
