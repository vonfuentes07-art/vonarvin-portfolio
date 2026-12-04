"""
WSGI config for vonarvin_site project.
Exposes both `application` (standard WSGI) and `app` (Vercel Python runtime).
"""

import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "vonarvin_site.settings")

application = get_wsgi_application()
app = application
