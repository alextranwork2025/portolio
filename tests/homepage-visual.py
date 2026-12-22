"""Optional browser QA for the running local app. Requires Python Playwright and Chromium.
Usage: python tests/homepage-visual.py http://127.0.0.1:3000
"""
import os
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip("/")
widths = [320, 375, 768, 1024, 1440]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH", "/usr/bin/chromium"), args=["--no-sandbox"])
    checks = 0
    for locale in ("vi", "en"):
        for width in widths:
            page = browser.new_page(viewport={"width": width, "height": 900}, device_scale_factor=1)
            page.goto(f"{base}/{locale}", wait_until="networkidle")
            page.evaluate("document.fonts.ready")
            page.locator("h1").wait_for()
            assert page.locator("h1").count() == 1
            for theme in ("light", "dark"):
                page.evaluate("(theme) => document.documentElement.classList.toggle('dark', theme === 'dark')", theme)
                size = page.evaluate("({v: document.documentElement.clientWidth, d: document.documentElement.scrollWidth})")
                assert size["d"] <= size["v"] + 1, (locale, width, theme, size)
                assert page.locator("main a[download]").count() == 1
                for selector in ("main a[href='/" + locale + "/projects']", "main a[href='/" + locale + "/contact']", "main a[download]"):
                    box = page.locator(selector).first.bounding_box()
                    assert box and box["height"] >= 43 and box["x"] >= -1 and box["x"] + box["width"] <= width + 1, (locale,width,theme,selector,box)
                checks += 1
                if locale == "vi" and width in (375, 1440) and os.getenv("QA_SCREENSHOTS"):
                    page.screenshot(path=f"{os.environ['QA_SCREENSHOTS']}/homepage-{width}-{theme}.png", full_page=True)
            page.close()
    page = browser.new_page(viewport={"width": 375, "height": 812})
    page.goto(base + "/vi", wait_until="networkidle")
    # Keyboard operation of the first primary action.
    project = page.locator("main a[href='/vi/projects']").first
    project.focus()
    assert project.evaluate("el => document.activeElement === el")
    project.press("Enter")
    page.wait_for_url("**/vi/projects")
    page.goto(base + "/vi", wait_until="networkidle")
    page.locator("main a[href='/vi/projects/erp-lexora']").first.click()
    page.wait_for_url("**/vi/projects/erp-lexora")
    page.goto(base + "/vi", wait_until="networkidle")
    page.locator("main a[href='/vi/about']").click()
    page.wait_for_url("**/vi/about")
    page.goto(base + "/en", wait_until="networkidle")
    page.locator("main a[href='/en/contact']").last.click()
    page.wait_for_url("**/en/contact")
    print(f"{checks} responsive checks: 5 widths × 2 languages × 2 themes; 4 navigation checks passed")
    browser.close()
