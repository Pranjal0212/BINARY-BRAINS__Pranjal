from django.contrib import admin

from .models import Attempt


@admin.register(Attempt)
class AttemptAdmin(admin.ModelAdmin):
    list_display = ("id", "score", "is_bot", "timestamp", "text_snippet")
    list_filter = ("is_bot",)
    search_fields = ("text_snippet",)
