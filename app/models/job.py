from app.db import db


class Job(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(120), nullable=False)
    description = db.Column(db.Text, nullable=True)
    source_url = db.Column(db.String(500), nullable=True)
    deadline = db.Column(db.Date, nullable=True)

    applications = db.relationship("Application", backref="job", lazy=True)
