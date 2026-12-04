"""ASGI config for vonarvin_site project."""

import os
from django.core.asgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "vonarvin_site.settings")

application = get_wsgi_application()
