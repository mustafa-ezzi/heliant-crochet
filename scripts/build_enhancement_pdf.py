"""Build a client-friendly VINTAGEPICKS_ENHANCEMENT_REPORT.pdf for Heliant Hook."""

from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "VINTAGEPICKS_ENHANCEMENT_REPORT.pdf"
ASSETS = Path(r"C:\Users\User\.cursor\projects\d-crochet-heliant\assets")

INK = (60, 20, 95)
PLUM = (110, 61, 147)
CREAM = (255, 248, 243)
PAPER = (255, 252, 250)
LILAC = (215, 182, 234)
BUTTER = (246, 227, 161)
BLUSH = (248, 230, 240)
MUTED = (90, 70, 110)
WHITE = (255, 255, 255)

# Plain-English ideas for the client
IDEAS = [
    {
        "num": "1",
        "priority": "Must have",
        "title": "Shop by category on the home page",
        "simple": "Add four big picture buttons: Wear, Home, Baby, and Custom.",
        "why": "Visitors can quickly find what they want instead of scrolling through everything.",
        "looks": "Four soft paper tiles with a photo and a short label. Tapping one opens that part of the shop.",
        "image": "heliant-after-01-category-tiles.jpg",
    },
    {
        "num": "2",
        "priority": "Must have",
        "title": "Show customer reviews",
        "simple": "Add a \"happy customers\" section with real short messages.",
        "why": "People pay in advance for handmade pieces. Seeing real praise helps them trust the shop.",
        "looks": "A few quote cards (like little notes) that slide on phones.",
        "image": "heliant-after-02-bestsellers-reviews.jpg",
    },
    {
        "num": "3",
        "priority": "Must have",
        "title": "Show Instagram / studio videos",
        "simple": "Add a row of Instagram photos or reels from @heliant.hook.",
        "why": "Crochet looks better in motion. Videos show texture, size, and the handmade feel.",
        "looks": "Four framed thumbnails. Tap opens Instagram.",
        "image": "heliant-after-03-instagram-trust.jpg",
    },
    {
        "num": "4",
        "priority": "Must have",
        "title": "Highlight popular pieces",
        "simple": "Add a \"Loved at the table\" row for bestsellers.",
        "why": "When someone is unsure what to buy, popular items feel safer to choose.",
        "looks": "3-4 product cards with a small \"popular\" sticker.",
        "image": None,
    },
    {
        "num": "5",
        "priority": "Nice to have",
        "title": "Customer photo gallery",
        "simple": "Show real photos of customers using or gifting the pieces.",
        "why": "Helps people imagine the product in real life, not only in studio photos.",
        "looks": "A simple photo wall: \"Tag us to be featured.\"",
        "image": None,
    },
    {
        "num": "6",
        "priority": "Nice to have",
        "title": "Moving trust line under the hero",
        "simple": "A gentle scrolling line with short promises.",
        "why": "Repeats important messages (handmade, delivery time, care) without cluttering the top.",
        "looks": "Example: Made to order · 10-15 working days · Packaged with care · One of a kind",
        "image": None,
    },
    {
        "num": "7",
        "priority": "Nice to have",
        "title": "Clearer second button on the hero",
        "simple": "Keep \"Shop the latest\". Change the second button to \"Browse by type\".",
        "why": "Sends shoppers into categories faster. \"About\" can stay in the menu.",
        "looks": "Same hero look — only the second button text/link changes.",
        "image": None,
    },
    {
        "num": "8",
        "priority": "Nice to have",
        "title": "Four trust promises before the email signup",
        "simple": "Add a short strip: Packaged with care · Small batches · Made for you · We're a message away.",
        "why": "Ends the page with comfort before asking for an email.",
        "looks": "Four small colored paper boxes in Heliant colors.",
        "image": None,
    },
]

SKIP = [
    ("Cash on Delivery (COD)", "Heliant takes full payment before stitching starts. COD does not fit this shop."),
    ("Loud \"trend slang\" writing", "Heliant should stay soft, calm, and handmade — not loud fashion slang."),
    ("Fake countdown timers", "Your 10-15 day handmade timeline is real. Honest wording is better than pressure tricks."),
]


class Report(FPDF):
    def __init__(self):
        super().__init__(format="A4")
        self.add_font("Body", "", r"C:\Windows\Fonts\arial.ttf")
        self.add_font("Body", "B", r"C:\Windows\Fonts\arialbd.ttf")
        self.add_font("Body", "I", r"C:\Windows\Fonts\ariali.ttf")

    def header(self):
        if self.page_no() == 1:
            return
        self.set_fill_color(*CREAM)
        self.rect(0, 0, 210, 12, "F")
        self.set_font("Body", "", 8)
        self.set_text_color(*PLUM)
        self.set_y(4)
        self.cell(0, 4, "Heliant Hook  ·  Website improvement ideas for review", align="L")
        self.ln(8)

    def footer(self):
        self.set_y(-12)
        self.set_font("Body", "", 8)
        self.set_text_color(*MUTED)
        self.cell(0, 8, f"Page {self.page_no()}/{{nb}}  ·  For client review  ·  Not a final design", align="C")

    def section(self, title):
        self.set_x(self.l_margin)
        self.set_font("Body", "B", 13)
        self.set_text_color(*INK)
        self.ln(3)
        self.cell(0, 8, title, new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(*LILAC)
        self.set_line_width(0.7)
        y = self.get_y()
        self.line(self.l_margin, y, 210 - self.r_margin, y)
        self.ln(4)

    def p(self, text, size=10, bold=False, color=INK):
        self.set_x(self.l_margin)
        self.set_font("Body", "B" if bold else "", size)
        self.set_text_color(*color)
        self.multi_cell(178, 5.2, text)
        self.ln(1.5)

    def label(self, text):
        self.set_x(self.l_margin)
        self.set_font("Body", "B", 9)
        self.set_text_color(*PLUM)
        self.cell(0, 5, text, new_x="LMARGIN", new_y="NEXT")

    def box(self, text, fill, h=10):
        self.set_x(self.l_margin)
        self.set_fill_color(*fill)
        self.set_draw_color(*INK)
        self.set_font("Body", "B", 10)
        self.set_text_color(*INK)
        self.multi_cell(178, h, f"  {text}", border=1, fill=True)
        self.ln(2)

    def add_image_if_exists(self, name, caption, max_h=72):
        path = ASSETS / name
        if not path.exists():
            return
        if self.get_y() > 180:
            self.add_page()
        self.set_x(self.l_margin)
        self.set_font("Body", "I", 8)
        self.set_text_color(*MUTED)
        self.cell(0, 4, caption, new_x="LMARGIN", new_y="NEXT")
        self.ln(1)
        # Fit width ~178mm, keep aspect
        self.image(str(path), x=self.l_margin, w=178, h=max_h)
        self.ln(4)


def build():
    pdf = Report()
    pdf.alias_nb_pages()
    pdf.set_auto_page_break(auto=True, margin=16)
    pdf.add_page()
    pdf.set_margins(16, 16, 16)

    # ---- Cover ----
    pdf.set_fill_color(*INK)
    pdf.rect(0, 0, 210, 62, "F")
    pdf.set_xy(16, 16)
    pdf.set_font("Body", "", 10)
    pdf.set_text_color(*LILAC)
    pdf.cell(0, 5, "CLIENT REVIEW DOCUMENT", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(16)
    pdf.set_font("Body", "B", 22)
    pdf.set_text_color(*WHITE)
    pdf.cell(0, 10, "Heliant Hook website", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(16)
    pdf.set_font("Body", "B", 16)
    pdf.set_text_color(*BUTTER)
    pdf.cell(0, 8, "Simple ideas to make the shop feel fuller & more trusted", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(16)
    pdf.set_font("Body", "", 10)
    pdf.set_text_color(*LILAC)
    pdf.cell(0, 6, "Inspired by Vintage Picks  ·  Kept in Heliant style", new_x="LMARGIN", new_y="NEXT")

    pdf.set_y(72)
    pdf.set_fill_color(*BLUSH)
    pdf.set_draw_color(*INK)
    pdf.rect(16, 72, 178, 36, "FD")
    pdf.set_xy(20, 76)
    pdf.set_font("Body", "B", 11)
    pdf.set_text_color(*INK)
    pdf.cell(0, 6, "In one sentence", new_x="LMARGIN", new_y="NEXT")
    pdf.set_x(20)
    pdf.set_font("Body", "", 10)
    pdf.multi_cell(
        170,
        5,
        "Your website already looks beautiful and on-brand. These ideas add "
        "the missing pieces shoppers expect: easier browsing, proof that people love the pieces, "
        "and more Instagram presence — without changing Heliant's soft handmade personality.",
    )

    pdf.set_y(118)
    pdf.section("What this document is")
    pdf.p(
        "This is a short proposal for you to review. It compares your live shop "
        "(helianthook.store) with a reference site (vintagepicks.pk) and lists only the "
        "ideas that would look good on Heliant."
    )
    pdf.p("No coding details. No jargon. Just: what we suggest, why it helps, and how it could look.")

    pdf.section("Quick summary")
    for label, value, fill in [
        ("Must-have ideas first", "4", BUTTER),
        ("Nice-to-have later", "4", BLUSH),
        ("Things we will NOT copy", "3", (248, 220, 228)),
    ]:
        pdf.set_fill_color(*fill)
        pdf.set_draw_color(*INK)
        pdf.set_font("Body", "B", 16)
        pdf.set_text_color(*INK)
        pdf.cell(28, 12, value, border=1, align="C", fill=True)
        pdf.set_font("Body", "", 10)
        pdf.cell(0, 12, f"   {label}", new_x="LMARGIN", new_y="NEXT")
    pdf.ln(3)

    pdf.section("Today vs after (simple)")
    pdf.set_font("Body", "B", 9)
    pdf.set_fill_color(*LILAC)
    pdf.set_text_color(*INK)
    pdf.cell(89, 7, "  Today on Heliant", border=1, fill=True)
    pdf.cell(89, 7, "  After these changes", border=1, fill=True, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Body", "", 9)
    rows = [
        ("Beautiful brand & hero", "Same brand — stronger shopping path"),
        ("Products on home page", "Categories + products + popular picks"),
        ("Instagram only in footer", "Instagram videos on the home page"),
        ("No customer reviews shown", "Real customer notes on the home page"),
        ("Trust is quiet", "Clear promises before email signup"),
    ]
    for i, (a, b) in enumerate(rows):
        pdf.set_fill_color(*(PAPER if i % 2 == 0 else CREAM))
        pdf.cell(89, 8, f"  {a}", border=1, fill=True)
        pdf.cell(89, 8, f"  {b}", border=1, fill=True, new_x="LMARGIN", new_y="NEXT")

    # ---- Ideas ----
    pdf.add_page()
    pdf.section("The ideas (easy list)")
    pdf.p("Start with the Must-have items. Nice-to-have can come in a second round.")

    for idea in IDEAS:
        if pdf.get_y() > 230 and idea.get("image"):
            pdf.add_page()
        elif pdf.get_y() > 250:
            pdf.add_page()

        fill = BUTTER if idea["priority"] == "Must have" else BLUSH
        pdf.box(f"{idea['num']}.  {idea['title']}    [{idea['priority']}]", fill, h=8)

        pdf.label("What we would add")
        pdf.p(idea["simple"], size=10)
        pdf.label("Why it helps your customers")
        pdf.p(idea["why"], size=10)
        pdf.label("How it could look")
        pdf.p(idea["looks"], size=10)

        if idea.get("image"):
            pdf.add_image_if_exists(
                idea["image"],
                "Preview mockup (concept only — final site will use your real photos & wording)",
                max_h=68,
            )
        pdf.ln(2)

    # ---- Full page & mobile previews ----
    pdf.add_page()
    pdf.section("Full page preview")
    pdf.p(
        "This shows the suggested home page order from top to bottom. "
        "Your current hero and studio story stay. New sections are added in the middle."
    )
    pdf.add_image_if_exists(
        "heliant-after-04-full-home-flow.jpg",
        "Desktop concept — how the enhanced home page could flow",
        max_h=160,
    )

    pdf.add_page()
    pdf.section("Mobile preview")
    pdf.p("Most shoppers in Pakistan browse on phones. This is how the same ideas can stack on a small screen.")
    # Center a mobile image narrower
    mobile = ASSETS / "heliant-after-05-mobile-home.jpg"
    if mobile.exists():
        pdf.set_font("Body", "I", 8)
        pdf.set_text_color(*MUTED)
        pdf.cell(0, 4, "Phone concept — same Heliant colors and soft paper look", new_x="LMARGIN", new_y="NEXT")
        pdf.ln(2)
        # ~90mm wide, centered
        pdf.image(str(mobile), x=60, w=90)

    pdf.add_page()
    pdf.section("What we will NOT copy from Vintage Picks")
    pdf.p("Vintage Picks is useful for structure. Some of their habits do not fit Heliant.")
    for item, why in SKIP:
        pdf.set_x(pdf.l_margin)
        pdf.set_fill_color(248, 220, 228)
        pdf.set_font("Body", "B", 10)
        pdf.set_text_color(*INK)
        pdf.multi_cell(178, 6, f"  Do not use: {item}", fill=True)
        pdf.set_x(pdf.l_margin)
        pdf.set_font("Body", "", 9)
        pdf.set_text_color(*MUTED)
        pdf.multi_cell(178, 5, f"  {why}")
        pdf.ln(3)

    pdf.section("Suggested order to build")
    pdf.p("If you approve, a sensible order is:")
    steps = [
        "1. Category tiles on home",
        "2. Customer reviews section",
        "3. Instagram / reel row",
        "4. Popular pieces row",
        "5. Trust strip + small polish (ticker, hero button, sold-out messaging)",
        "6. Customer photo gallery (when you have enough tagged photos)",
    ]
    for s in steps:
        pdf.set_x(pdf.l_margin)
        pdf.set_fill_color(*PAPER)
        pdf.set_draw_color(*LILAC)
        pdf.set_font("Body", "", 10)
        pdf.set_text_color(*INK)
        pdf.cell(178, 8, f"  {s}", border=1, fill=True, new_x="LMARGIN", new_y="NEXT")
        pdf.ln(1)

    pdf.ln(4)
    pdf.section("What we need from you")
    pdf.p("To build this well, please share (when ready):")
    needs = [
        "5-10 short customer messages we can show as reviews (with permission)",
        "Links to 3-4 Instagram posts/reels you want featured",
        "Which products should count as \"popular\" for now",
        "Any wording you prefer for section titles",
    ]
    for n in needs:
        pdf.p(f"•  {n}", size=10)

    pdf.ln(6)
    pdf.set_fill_color(*INK)
    pdf.rect(16, pdf.get_y(), 178, 28, "F")
    y = pdf.get_y() + 6
    pdf.set_xy(20, y)
    pdf.set_font("Body", "B", 12)
    pdf.set_text_color(*WHITE)
    pdf.cell(0, 6, "Bottom line")
    pdf.set_xy(20, y + 9)
    pdf.set_font("Body", "", 10)
    pdf.set_text_color(*BUTTER)
    pdf.multi_cell(
        170,
        5,
        "Keep Heliant's soft handmade look. Add clearer shopping paths and more trust. "
        "That is the whole plan.",
    )

    pdf.ln(10)
    pdf.set_x(pdf.l_margin)
    pdf.set_font("Body", "I", 8)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        178,
        4,
        "References: https://www.helianthook.store/  ·  https://vintagepicks.pk/\n"
        "Mockups are concepts for discussion. Final design will use your real photos, copy, and brand rules.\n"
        "Prepared for Heliant Hook client review · December 2026",
    )

    pdf.output(OUT)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    build()
