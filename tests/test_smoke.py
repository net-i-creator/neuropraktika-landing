def test_homepage_renders_neuropraktika(test_client):
    response = test_client.get("/")

    assert response.status_code == 200
    assert "НейроПрактика" in response.text


def test_homepage_contains_required_sections(test_client):
    response = test_client.get("/")
    html = response.text

    for section_id in (
        "tools",
        "audience",
        "problems",
        "outcomes",
        "program",
        "workflows",
        "cases",
        "format",
        "pricing",
        "mentor",
        "faq",
        "apply",
        "contacts",
    ):
        assert f'id="{section_id}"' in html


def test_homepage_has_application_form_and_clean_render(test_client):
    response = test_client.get("/")
    html = response.text.lower()

    assert 'method="post"' in html
    assert 'action="/apply"' in html
    assert "{{" not in html
    assert "{%" not in html
    assert "lorem ipsum" not in html


def test_homepage_uses_real_media_and_tool_images(test_client):
    response = test_client.get("/")
    html = response.text

    assert "mentor-photo.jpg" in html
    assert "workshop-laptop.jpg" in html
    assert "workspace-notes.jpg" in html
    assert "mentor-creator.svg" not in html
    assert 'class="tool-logo"' in html
    assert "/img/logos/openai.svg" in html
    assert "/img/logos/gemini.svg" in html
    assert "/img/logos/google-sheets.svg" in html


def test_apply_accepts_basic_payload(test_client):
    response = test_client.post(
        "/apply",
        data={
            "name": "Анна",
            "phone_or_telegram": "@anna",
            "role": "маркетолог",
            "format": "Практикум",
            "goal": "Ускорить ресёрч и подготовку документов",
            "comment": "Интересуют промпты для контента",
        },
    )

    assert response.status_code == 200
    assert response.json()["status"] == "received"
