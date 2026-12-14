from django.test import SimpleTestCase
from rest_framework.test import APIClient


class NoticeApiTests(SimpleTestCase):
    def setUp(self):
        self.client = APIClient()

    def test_public_locales(self):
        for locale in ("uk", "sv"):
            with self.subTest(locale=locale):
                response = self.client.get(f"/api/notices/{locale}/")
                self.assertEqual(response.status_code, 200)
                data = response.json()
                self.assertEqual([n["slug"] for n in data], ["welcome", "meeting"])
                for notice in data:
                    self.assertEqual(notice["locale"], locale)
                    self.assertEqual(set(notice), {"slug", "locale", "title", "summary"})

    def test_unsupported_locale(self):
        self.assertEqual(self.client.get("/api/notices/en/").status_code, 400)

    def test_read_only(self):
        self.assertEqual(self.client.post("/api/notices/uk/", {}, format="json").status_code, 405)
