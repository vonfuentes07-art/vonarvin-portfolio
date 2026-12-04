from django.contrib import messages
from django.db import DatabaseError
from django.http import JsonResponse
from django.shortcuts import redirect, render
from django.urls import reverse

from .forms import ContactForm


HOBBIES = [
    {
        "number": "01",
        "title": "JOGGING",
        "category": "ENDURANCE & FITNESS",
        "description": (
            "I enjoy jogging because it helps me stay active, improve my "
            "endurance, and maintain a healthy lifestyle."
        ),
        "image": "images/hobby-jogging.jpg",
        "alt": "Running shoes mid-stride on an athletic track",
        "layout": "wide-lead",
    },
    {
        "number": "02",
        "title": "FISH KEEPING",
        "category": "PATIENCE & CARE",
        "description": (
            "I enjoy fish keeping because taking care of fish is relaxing "
            "and teaches me patience and responsibility."
        ),
        "image": "images/hobby-fishkeeping.jpg",
        "alt": "Serene illuminated aquascape aquarium with tropical fish",
        "layout": "tall-feature",
    },
    {
        "number": "03",
        "title": "DANCING",
        "category": "EXPRESSION & RHYTHM",
        "description": (
            "I enjoy dancing because it allows me to express myself, have "
            "fun, and improve my coordination."
        ),
        "image": "images/hobby-dancing.jpg",
        "alt": "Expressive dancer silhouette in motion in a minimalist studio",
        "layout": "editorial-square",
    },
    {
        "number": "04",
        "title": "BADMINTON",
        "category": "FOCUS & AGILITY",
        "description": (
            "Playing badminton is one of my favorite activities. It helps me "
            "stay active, enjoy friendly games, and practice focus and "
            "coordination."
        ),
        "image": "images/hobby-badminton.jpg",
        "alt": "Carbon badminton racket and feather shuttlecock above an indoor court",
        "layout": "editorial-wide",
    },
    {
        "number": "05",
        "title": "BASKETBALL",
        "category": "TEAMWORK & DISCIPLINE",
        "description": (
            "I enjoy playing basketball because it keeps me physically active "
            "and helps me practice teamwork and discipline."
        ),
        "image": "images/hobby-basketball.jpg",
        "alt": "Basketball on a modern court with glass backboard under rim lighting",
        "layout": "cinematic-span",
    },
]


def _get_portfolio_context(form):
    return {
        "form": form,
        "hobbies": HOBBIES,
        "owner": {
            "name": "VON ARVIN L. FUENTES",
            "short_name": "VON ARVIN L FUENTES",
            "headline": "STUDENT. CREATIVE THINKER. ALWAYS GROWING.",
            "phone": "09811825635",
            "email": "renantnaysay@gmail.com",
            "reference_url": "https://rence23.pythonanywhere.com/",
        },
    }


def home(request):
    """Render the main portfolio page and handle contact form submissions."""
    is_ajax = request.headers.get("X-Requested-With") == "XMLHttpRequest"

    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            try:
                form.save()
            except DatabaseError:
                error_msg = (
                    "We could not save your message right now due to a temporary "
                    "database issue. Please try again or reach out directly via email."
                )
                if is_ajax:
                    return JsonResponse(
                        {"success": False, "message": error_msg},
                        status=500,
                    )
                messages.error(request, error_msg)
                return render(request, "portfolio/index.html", _get_portfolio_context(form), status=500)

            success_msg = (
                "Thank you for reaching out! Your message has been received "
                "and Von Arvin will get back to you soon."
            )
            if is_ajax:
                return JsonResponse({"success": True, "message": success_msg}, status=201)

            messages.success(request, success_msg)
            return redirect(f"{reverse('portfolio:home')}#contact")

        if is_ajax:
            return JsonResponse(
                {
                    "success": False,
                    "message": "Please review the highlighted fields and try again.",
                    "errors": {field: list(errs) for field, errs in form.errors.items()},
                },
                status=400,
            )

        messages.error(request, "Please correct the errors below and submit again.")
        return render(request, "portfolio/index.html", _get_portfolio_context(form), status=400)

    form = ContactForm()
    return render(request, "portfolio/index.html", _get_portfolio_context(form))
