import contextlib
import io
import json
import unittest

from content import main, resolve


class ContentResolutionTests(unittest.TestCase):
    def test_published_ukrainian_page(self):
        self.assertEqual(resolve("uk", "about"), {
            "locale": "uk", "slug": "about", "title": "Про проєкт"
        })

    def test_published_swedish_page(self):
        self.assertEqual(resolve("sv", "about"), {
            "locale": "sv", "slug": "about", "title": "Om projektet"
        })

    def test_draft_is_not_returned(self):
        self.assertIsNone(resolve("uk", "draft"))

    def test_missing_page(self):
        self.assertIsNone(resolve("sv", "missing"))

    def test_no_cross_locale_fallback(self):
        self.assertIsNone(resolve("uk", "guide"))

    def test_unsupported_locale(self):
        self.assertIsNone(resolve("en", "about"))

    def test_cli_success(self):
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            self.assertEqual(main(["sv", "about"]), 0)
        self.assertEqual(json.loads(output.getvalue()), resolve("sv", "about"))

    def test_cli_missing(self):
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            self.assertEqual(main(["uk", "draft"]), 1)
        self.assertIsNone(json.loads(output.getvalue()))

    def test_cli_usage(self):
        with contextlib.redirect_stderr(io.StringIO()):
            self.assertEqual(main([]), 2)


if __name__ == "__main__":
    unittest.main()
