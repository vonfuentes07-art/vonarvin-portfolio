from django.test import TestCase
from django.urls import reverse

from .models import ContactMessage


class PortfolioViewsTest(TestCase):
    def test_home_page_renders_with_required_content(self):
        response = self.client.get(reverse("portfolio:home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "VON ARVIN L. FUENTES")
        self.assertContains(response, "STUDENT. CREATIVE THINKER. ALWAYS GROWING.")
        self.assertContains(response, "BEYOND THE")
        self.assertContains(response, "CLASSROOM")
        self.assertContains(response, "PERSONAL PORTFOLIO")
        self.assertContains(response, "WEBSITE")
        self.assertContains(response, "09811825635")
        self.assertContains(response, "renantnaysay@gmail.com")

    def test_contact_form_valid_submission_saves_message(self):
        payload = {
            "full_name": "Alex Rivera",
            "email": "alex@example.com",
            "subject": "Collaboration Inquiry",
            "message": "Hello Von Arvin, I loved your portfolio and would like to connect!",
        }
        response = self.client.post(reverse("portfolio:home"), data=payload)
        self.assertEqual(response.status_code, 302)
        self.assertEqual(ContactMessage.objects.count(), 1)
        saved = ContactMessage.objects.first()
        self.assertEqual(saved.full_name, "Alex Rivera")
        self.assertEqual(saved.email, "alex@example.com")

    def test_contact_form_invalid_submission_returns_400(self):
        payload = {
            "full_name": "A",
            "email": "not-an-email",
            "subject": "Hi",
            "message": "Short",
        }
        response = self.client.post(reverse("portfolio:home"), data=payload)
        self.assertEqual(response.status_code, 400)
        self.assertEqual(ContactMessage.objects.count(), 0)

    def test_contact_form_ajax_submission(self):
        payload = {
            "full_name": "Jamie Santos",
            "email": "jamie@example.com",
            "subject": "Quick Hello",
            "message": "Great work on your personal portfolio website!",
        }
        response = self.client.post(
            reverse("portfolio:home"),
            data=payload,
            HTTP_X_REQUESTED_WITH="XMLHttpRequest",
        )
        self.assertEqual(response.status_code, 201)
        self.assertJSONEqual(
            response.content,
            {
                "success": True,
                "message": (
                    "Thank you for reaching out! Your message has been received "
                    "and Von Arvin will get back to you soon."
                ),
            },
        )
        self.assertEqual(ContactMessage.objects.count(), 1)
