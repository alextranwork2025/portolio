"""HTTP integration acceptance for a locally running production build.
Run: VERCEL_ENV=production npm run build && VERCEL_ENV=production npm start
Then: python tests/homepage-smoke.py http://127.0.0.1:3000
"""
import concurrent.futures
import json
import re
import sys
import urllib.request
from html.parser import HTMLParser
from urllib.parse import urlparse

BASE = sys.argv[1].rstrip("/")
CANONICAL = "https://alextran.vercel.app"

class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.meta = {}
        self.links = {}
        self.anchors = []
        self.headings = []
        self.scripts = []
        self.heading = False
        self.json_ld = False
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            self.meta[a.get("name", a.get("property"))] = a.get("content")
        if tag == "link":
            self.links[(a.get("rel"), a.get("hreflang"))] = a.get("href")
        if tag == "a":
            self.anchors.append(a)
        if tag in ("h1", "h2", "h3"):
            self.headings.append([tag, ""])
            self.heading = True
        if tag == "script" and a.get("type") == "application/ld+json":
            self.json_ld = True

    def handle_endtag(self, tag):
        if tag in ("h1", "h2", "h3"):
            self.heading = False
        if tag == "script":
            self.json_ld = False

    def handle_data(self, data):
        if self.heading:
            self.headings[-1][1] += data
        if self.json_ld:
            self.scripts.append(json.loads(data))

def fetch(path):
    with urllib.request.urlopen(BASE + path, timeout=30) as response:
        assert response.status == 200, path
        return response.read(), response.headers

def check_route(url):
    path = urlparse(url).path
    b, _ = fetch(path)
    page = Page(b.decode())
    assert page.links[("canonical", None)] == url, path
    assert page.links[("alternate", "vi")] and page.links[("alternate", "en")], path
    assert page.meta["robots"] == "index, follow", path
    assert page.meta["og:image"] == f"{CANONICAL}/brand/share-{path.split('/')[1]}.png", path
    assert page.meta["twitter:card"] == "summary_large_image", path
    assert page.meta["description"], path
    return path

sitemap, _ = fetch("/sitemap.xml")
urls = re.findall(r"<loc>(.*?)</loc>", sitemap.decode())
assert len(urls) == 90, len(urls)
assert all("/cv-tran-viet-anh.pdf" not in url for url in urls)
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as executor:
    print(f"SEO route checks: {len(list(executor.map(check_route, urls)))}/90")
for locale in ("vi", "en"):
    path = "/" + locale
    html = fetch(path)[0].decode()
    page = Page(html)
    ordered_ids = ["personal-profile", "resume-contact", "resume-education", "work-experience", "selected-projects", "core-competencies"]
    positions = [html.index(f'id="{section}"') for section in ordered_ids]
    assert positions == sorted(positions), path
    header = html.split("</header>", 1)[0].split("<header", 1)[-1]
    assert "/brand/alex-mark.png" not in header, path
    assert all(company in html for company in ["LLA Technology","BMSTECH","BLUEOC","GREENWICH","ALPHAWAY TECHNOLOGY"])
    assert "mailto:alextran.work2025@gmail.com" in html
    assert [h for h in page.headings if h[0] == "h1"] == [["h1", "Trần Việt Anh"]]
    h2 = [h[1] for h in page.headings if h[0] == "h2"]
    expected = ["Liên hệ", "Học vấn", "Kinh nghiệm làm việc", "Dự án tiêu biểu", "Năng lực chuyên môn"] if locale == "vi" else ["Contact", "Education", "Work Experience", "Selected Projects", "Core Competencies"]
    assert h2 == expected, (path, h2)
    links = {a.get("href") for a in page.anchors}
    required = ["/projects", "/projects/erp-lexora", "/projects/enterprise-lms", "/projects/university-management", "/projects/hospital-asset-management", "/skills", "/about", "/contact"]
    assert {path + p for p in required} <= links, (path, {path+p for p in required} - links)
    assert sum(a.get("href") == "/cv-tran-viet-anh.pdf" and "download" in a for a in page.anchors) == 1
    assert any(a.get("href") == "/cv-tran-viet-anh.pdf" and a.get("target") == "_blank" for a in page.anchors)
    assert "profile.jpg" in fetch(path)[0].decode()
    assert page.scripts and any("@graph" in s for s in page.scripts)
    print(f"{locale}: heading hierarchy, 8 resume destinations, CV actions and WebSite schema passed")
_, headers = fetch("/cv-tran-viet-anh.pdf")
assert "noindex" in headers["X-Robots-Tag"]
assert b"Allow: /" in fetch("/robots.txt")[0]
for asset in ("alex-mark.png", "favicon.png", "apple-touch-icon.png", "alex-logo.png", "share-vi.png", "share-en.png"):
    assert fetch("/brand/" + asset)[1].get_content_type() == "image/png"
print("CV noindex, production robots, 6 brand assets passed")

assert fetch("/images/profile.jpg")[1].get_content_type() == "image/jpeg"
print("Profile portrait accessible")
