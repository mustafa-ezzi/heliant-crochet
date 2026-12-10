from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("studio", "0004_studiosettings_font"),
    ]

    operations = [
        migrations.CreateModel(
            name="InstagramPost",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("url", models.URLField()),
                ("embed_url", models.URLField(max_length=220)),
                ("caption", models.CharField(blank=True, max_length=80)),
                ("cover", models.TextField(blank=True)),
                ("position", models.PositiveSmallIntegerField(default=0)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
            options={
                "ordering": ["position", "id"],
            },
        ),
    ]
