from datetime import datetime

from app.db import db


class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    candidate_name = db.Column(db.String(120), nullable=False)
    resume_text = db.Column(db.Text, nullable=True)
    status = db.Column(db.String(50), nullable=False, default="draft")
    compatibility_report = db.Column(db.JSON, nullable=True)
    cover_letter = db.Column(db.Text, nullable=True)
    cover_letter_version = db.Column(db.Integer, nullable=False, default=0)
    notes = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )
    job_id = db.Column(db.Integer, db.ForeignKey("job.id"), nullable=True)
    cover_letter_drafts = db.relationship(
        "CoverLetterDraft",
        backref="application",
        cascade="all, delete-orphan",
        lazy=True,
        order_by="CoverLetterDraft.version",
    )
