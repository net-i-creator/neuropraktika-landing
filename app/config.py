import os
from dataclasses import dataclass


def _read_bool(name: str, default: bool) -> bool:
    value = os.getenv(name)
    if value is None:
        return default

    normalized = value.strip().lower()
    if normalized in {"1", "true", "yes", "on"}:
        return True
    if normalized in {"0", "false", "no", "off"}:
        return False

    raise ValueError(
        f"Invalid boolean value for {name}: {value!r}. "
        "Use one of: true, false, 1, 0, yes, no, on, off."
    )


@dataclass(frozen=True)
class Settings:
    app_name: str
    environment: str
    debug: bool


def get_settings() -> Settings:
    return Settings(
        app_name=os.getenv("APP_NAME", "НейроПрактика"),
        environment=os.getenv("APP_ENV", "development"),
        debug=_read_bool("DEBUG", False),
    )
