from app.db import db


class Application(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    candidate_name = db.Column(db.String(120), nullable=False)
    resume_text = db.Column(db.Text, nullable=True)
    job_id = db.Column(db.Integer, db.ForeignKey("job.id"), nullable=True)
