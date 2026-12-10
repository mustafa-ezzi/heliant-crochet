from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("catalog", "0002_product_hidden_variant_stock_alter_productimage_src"),
    ]

    operations = [
        migrations.AddField(
            model_name="product",
            name="popular",
            field=models.BooleanField(default=False),
        ),
    ]
