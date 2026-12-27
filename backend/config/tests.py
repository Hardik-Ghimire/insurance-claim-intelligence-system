from django.test import SimpleTestCase


class HealthTests(SimpleTestCase):
    def test_public_response(self):
        self.assertEqual(self.client.get("/api/health/").json(), {"status": "ok"})

    def test_read_only(self):
        self.assertEqual(self.client.post("/api/health/").status_code, 405)
