# Claimwise development

From the repository root, activate the Python virtual environment, then run:

    python -m pip install -r backend/requirements.txt
    python backend/init_env.py
    python backend/manage.py migrate
    python backend/manage.py runserver

In another terminal run cd frontend, npm ci, then npm run dev.
Vite proxies /api/ to localhost port 8000. In deployment route /api/ to Django.
Only the home page and health endpoint are connected. Other pages are placeholders.

## Configuration

Keep backend/.env private. init_env.py preserves existing files. For deployment
set a fresh DJANGO_SECRET_KEY, DJANGO_DEBUG=False and comma-separated
DJANGO_ALLOWED_HOSTS in the environment. Never reuse the former committed key.
SQLite needs no credentials. VITE_ variables are public. Use frontend/.env
only to override the default API base URL.

## Data flow

Routes select pages. Pages compose hooks and pass props and callbacks to
components. Hooks own request state and cancel stale work. Services handle
HTTP and response validation. Utils contain pure functions. Keep form input
local and derive filtered lists from source data. Keep authorization, claim
validation and risk rules in Django domain services called by views.
The health endpoint checks API reachability only.

Run python backend/manage.py test config from the root. From frontend run
node --test tests/requestState.test.js, npm run lint and npm run build.
