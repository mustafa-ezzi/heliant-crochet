import re

from rest_framework.decorators import api_view
from rest_framework.response import Response

from studio.models import InstagramPost

POST_LINK = re.compile(
    r"^https?://(?:www\.)?instagram\.com/(?:[A-Za-z0-9_.]+/)?(p|reel|reels|tv)/([A-Za-z0-9_-]+)",
    re.IGNORECASE,
)
MAX_POSTS = 12


def parse_post_link(value):
    match = POST_LINK.match(str(value or "").strip())
    if match is None:
        return None
    kind = match.group(1).lower()
    code = match.group(2)
    path = "reel" if kind in ("reel", "reels") else "p"
    url = f"https://www.instagram.com/{path}/{code}/"
    return url, f"{url}embed/"


def cover_problem(src):
    if src and not (src.startswith("https://") or src.startswith("/images/")):
        return "That photo address is not one we can show."
    return None


def serialize_post(post):
    return {
        "id": post.id,
        "url": post.url,
        "embed_url": post.embed_url,
        "caption": post.caption,
        "cover": post.cover,
        "position": post.position,
    }


@api_view(["GET"])
def instagram_posts(request):
    return Response([serialize_post(post) for post in InstagramPost.objects.all()[:MAX_POSTS]])
