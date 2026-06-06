import os


class Config:
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "sqlite:///applyiq.db")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
