from django import forms
from .models import ContactMessage


class ContactForm(forms.ModelForm):
    """Validated contact form for visitor inquiries."""

    class Meta:
        model = ContactMessage
        fields = ["full_name", "email", "subject", "message"]
        widgets = {
            "full_name": forms.TextInput(
                attrs={
                    "placeholder": "Enter your full name",
                    "autocomplete": "name",
                    "required": True,
                }
            ),
            "email": forms.EmailInput(
                attrs={
                    "placeholder": "you@example.com",
                    "autocomplete": "email",
                    "required": True,
                }
            ),
            "subject": forms.TextInput(
                attrs={
                    "placeholder": "What would you like to talk about?",
                    "required": True,
                }
            ),
            "message": forms.Textarea(
                attrs={
                    "placeholder": "Write your message here...",
                    "rows": 5,
                    "required": True,
                }
            ),
        }

    def clean_full_name(self):
        full_name = (self.cleaned_data.get("full_name") or "").strip()
        if len(full_name) < 2:
            raise forms.ValidationError("Please enter your full name (at least 2 characters).")
        return full_name

    def clean_subject(self):
        subject = (self.cleaned_data.get("subject") or "").strip()
        if len(subject) < 3:
            raise forms.ValidationError("Please provide a brief subject (at least 3 characters).")
        return subject

    def clean_message(self):
        message = (self.cleaned_data.get("message") or "").strip()
        if len(message) < 10:
            raise forms.ValidationError("Please write a message of at least 10 characters.")
        return message
