from app.db import db
from app.models.job import Job


def seed_data():
    if Job.query.first():
        return

    db.session.add(
        Job(
            title="Sample Job",
            description="Sample job description.",
        )
    )
    db.session.commit()
