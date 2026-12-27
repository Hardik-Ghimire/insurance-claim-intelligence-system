"""Generate a private development configuration once."""
from pathlib import Path
from secrets import token_urlsafe

if __name__ == "__main__":
    path = Path(__file__).with_name(".env")
    try:
        with path.open("x", encoding="utf-8") as env:
            env.write(f"DJANGO_SECRET_KEY={token_urlsafe(64)}\nDJANGO_DEBUG=True\n")
    except FileExistsError:
        print("Existing backend/.env preserved.")
