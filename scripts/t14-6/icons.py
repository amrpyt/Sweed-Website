"""بيصغر خط الأيقونات للأيقونات المستخدمة بس. محتاج: pip install fonttools brotli
المصدر الكامل في references/approved-t14-6/fonts. شغله بعد إضافة أي أيقونة جديدة:
python3 scripts/t14-6/icons.py"""
import glob
import re
from fontTools import subset

css = "".join(open(name, encoding="utf-8").read() for name in glob.glob("apps/web/src/styles/approved/*.css"))
codes = {int(code, 16) for code in re.findall(r'content:\s*"\\([ef][0-9a-f]{3})"', css)}
for name in ("icons-solid", "icons-brands"):
    options = subset.Options(flavor="woff2", layout_features=[])
    font = subset.load_font(f"references/approved-t14-6/fonts/{name}.woff2", options)
    tool = subset.Subsetter(options)
    tool.populate(unicodes=codes)
    tool.subset(font)
    subset.save_font(font, f"apps/web/public/approved/fonts/{name}.woff2", options)
    print(name, len(font.getBestCmap()), "أيقونة")
