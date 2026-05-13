from fastapi import APIRouter, Request
from fastapi.templating import Jinja2Templates

from app.config import get_settings

router = APIRouter()
templates = Jinja2Templates(directory="app/templates")


@router.get("/")
async def homepage(request: Request):
    return templates.TemplateResponse(
        request,
        "index.html",
        {
            "settings": get_settings(),
        },
    )
