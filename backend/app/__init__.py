from flask import Flask

from .db import init_db


def create_app(config_object="app.config.Config"):
    app = Flask(__name__)
    app.config.from_object(config_object)

    init_db(app)

    from .routes.analysis import analysis_bp
    from .routes.applications import applications_bp
    from .routes.cover_letters import cover_letters_bp
    from .routes.jobs import jobs_bp
    from .routes.suggestions import suggestions_bp

    app.register_blueprint(applications_bp)
    app.register_blueprint(cover_letters_bp)
    app.register_blueprint(jobs_bp)
    app.register_blueprint(suggestions_bp)
    app.register_blueprint(analysis_bp)

    return app
