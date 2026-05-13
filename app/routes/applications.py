from fastapi import APIRouter, Form

router = APIRouter()


@router.post("/apply")
async def apply(
    name: str = Form(""),
    phone_or_telegram: str = Form(""),
    role: str = Form(""),
    goal: str = Form(""),
    format: str = Form(""),
    comment: str = Form(""),
):
    return {
        "status": "received",
        "message": "Заявка принята для демо-обработки.",
        "application": {
            "name": name,
            "phone_or_telegram": phone_or_telegram,
            "role": role,
            "goal": goal,
            "format": format,
            "comment": comment,
        },
    }
