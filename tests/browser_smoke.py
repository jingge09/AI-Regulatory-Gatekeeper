"""Playwright browser checks. Requires a working Chromium executable."""
import os
from pathlib import Path
import unittest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class BrowserSmoke(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pw = sync_playwright().start()
        executable = os.environ.get("BROWSER_EXECUTABLE")
        try:
            cls.browser = cls.pw.chromium.launch(executable_path=executable, args=["--no-sandbox"] if executable else ["--no-sandbox"])
        except Exception as exc:
            cls.pw.stop()
            raise unittest.SkipTest(f"Chromium unavailable in this environment: {exc}")

    @classmethod
    def tearDownClass(cls):
        if hasattr(cls, "browser"):
            cls.browser.close()
        if hasattr(cls, "pw"):
            try: cls.pw.stop()
            except Exception: pass

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 1280, "height": 900}, accept_downloads=True)
        self.errors = []
        self.page.on("pageerror", lambda err: self.errors.append(str(err)))
        self.page.goto(ROOT.joinpath("index.html").as_uri())

    def tearDown(self): self.page.close()

    def test_initial_render_and_threshold_boundary(self):
        self.assertEqual(self.page.locator("#results-table tr").count(), 5)
        self.assertIn("Small AI startup", self.page.locator("#profile-select").inner_text())
        self.page.locator("#profile-select").select_option("2")
        self.page.locator("#org-compute").fill("25")
        self.assertIn("No systemic-risk trigger", self.page.locator("#results-table tr:nth-child(3)").inner_text())
        self.page.locator("#org-compute").fill("25.1")
        self.assertIn("Systemic-risk trigger", self.page.locator("#results-table tr:nth-child(3)").inner_text())

    def test_open_source_conditions_and_designation(self):
        self.page.locator("#profile-select").select_option("0")
        self.assertIn("53(1)(c)", self.page.locator("#results-table").inner_text())
        self.page.locator("#org-designated").check()
        self.assertIn("Systemic-risk trigger", self.page.locator("#results-table").inner_text())

    def test_counterfactual_obligation_toggle_and_costs(self):
        original = self.page.locator("#results-table").inner_text()
        self.page.locator(".obligation-editor summary").click()
        self.page.locator("#policy-rules [data-rule='55a']").uncheck()
        self.assertNotEqual(original, self.page.locator("#results-table").inner_text())
        self.page.locator(".cost-editor summary").click()
        self.page.locator("#cost-53a-low").fill("13000")
        self.assertIn("low ≤ base ≤ high", self.page.locator("#error-message").inner_text())

    def test_add_remove_export_import_reproducibly(self):
        start = self.page.locator("#checksum-display").inner_text()
        with self.page.expect_download() as download:
            self.page.locator("#export-button").click()
        exported_path = Path(download.value.path())
        exported = exported_path.read_text()
        self.assertIn('"checksum": "fnv1a-', exported)
        self.page.locator("#add-profile").click()
        self.assertEqual(self.page.locator("#results-table tr").count(), 6)
        self.page.locator("#remove-profile").click()
        self.assertEqual(self.page.locator("#results-table tr").count(), 5)
        self.assertEqual(start, self.page.locator("#checksum-display").inner_text())
        self.page.locator("#alt-threshold").fill("27")
        self.page.locator("#import-file").set_input_files(exported_path)
        self.assertEqual(start, self.page.locator("#checksum-display").inner_text())

    def test_mobile_overflow_keyboard_focus_and_no_console_exceptions(self):
        self.page.set_viewport_size({"width": 390, "height": 844})
        self.assertLessEqual(self.page.evaluate("document.documentElement.scrollWidth"), 390)
        self.page.keyboard.press("Tab")
        self.assertEqual(self.page.evaluate("document.activeElement.tagName"), "A")
        self.assertEqual(self.errors, [])


if __name__ == "__main__": unittest.main(verbosity=2)
