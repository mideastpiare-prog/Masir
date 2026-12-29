"""فونت‌های گوگل را هنگام بیلد داخل برنامه می‌گذارد تا آفلاین هم آیکون‌ها درست دیده شوند."""
import hashlib, html, os, re, urllib.request

UA = "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read()

os.makedirs("www/fonts", exist_ok=True)
page = open("www/index.html", encoding="utf-8").read()
links = re.findall(r'<link href="(https://fonts\.googleapis\.com/css2[^"]+)"[^>]*>', page)
assert links, "no font links found"

def local(m):
    data = get(m.group(1))
    name = hashlib.md5(m.group(1).encode()).hexdigest() + ".woff2"
    open("www/fonts/" + name, "wb").write(data)
    return "url(fonts/%s)" % name

for url in links:
    css = get(html.unescape(url)).decode()
    css = re.sub(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", local, css)
    page = re.sub(r'<link href="%s"[^>]*>' % re.escape(url), lambda m: "<style>" + css + "</style>", page)

open("www/index.html", "w", encoding="utf-8").write(page)
print("fonts:", len(os.listdir("www/fonts")))
