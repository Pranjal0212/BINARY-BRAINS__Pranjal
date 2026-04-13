from django.db import models


class Attempt(models.Model):
    """One proof-of-humanity evaluation (persisted after streaming completes)."""

    text_snippet = models.CharField(max_length=512)
    score = models.PositiveSmallIntegerField()
    is_bot = models.BooleanField()
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-timestamp"]

    def __str__(self) -> str:
        return f"{self.score} ({'bot' if self.is_bot else 'human'}) @ {self.timestamp:%Y-%m-%d %H:%M}"
