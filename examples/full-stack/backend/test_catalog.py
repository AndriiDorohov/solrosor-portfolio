import unittest
from catalog import published_notices


class CatalogTests(unittest.TestCase):
    def test_uk(self):
        self.assertEqual([n.slug for n in published_notices("uk")], ["welcome", "meeting"])
        self.assertTrue(all(n.locale == "uk" for n in published_notices("uk")))

    def test_sv(self):
        self.assertEqual([n.slug for n in published_notices("sv")], ["welcome", "meeting"])
        self.assertTrue(all(n.locale == "sv" for n in published_notices("sv")))

    def test_no_drafts(self):
        self.assertTrue(all(n.published for n in published_notices("uk")))

    def test_invalid_locale(self):
        with self.assertRaises(ValueError):
            published_notices("en")
