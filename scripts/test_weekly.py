"""Offline checks for the weekly generator and a disposable Astro build fixture."""
from datetime import date
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import generate_weekly as weekly

DAY = date(2026, 12, 11)
ITEMS = {f"demo/app{i}": f"{kind} tool for testing" for i, kind in
         enumerate(["desktop", "music", "terminal", "CLI", "AI", "LLM"])}
ROWS = [dict(repo=repo, group=i // 2, summary="整理本地文件。", feature="可按类型分组。")
        for i, repo in enumerate(ITEMS)]


class WeeklyTest(unittest.TestCase):
    def test_source(self):
        data = b"""<rss><channel><pubDate>Fri, 11 Dec 2026 00:00:00 GMT</pubDate>
        <item><link>https://github.com/test/editor</link>
        <description>&lt;p&gt;An editor for CLI&lt;/p&gt;&lt;hr&gt;README</description></item>
        <item><link>https://github.com/test/awesome-list</link><description>CLI list for you</description></item>
        <item><link>https://github.com.evil/test/tool</link><description>CLI malicious link</description></item>
        <item><link>https://github.com/test/..</link><description>CLI malicious link</description></item>
        </channel></rss>"""
        self.assertEqual(weekly.parse_feed(data, DAY), [("test/editor", "An editor for CLI")])
        with self.assertRaises(ValueError):
            weekly.parse_feed(data, date(2026, 12, 21))

    def test_rotation(self):
        with TemporaryDirectory() as directory:
            path = Path(directory)
            (path / "github-weekly-2026-11-13.md").write_text("https://github.com/demo/old")
            (path / "github-weekly-2026-11-06.md").write_text("https://github.com/demo/back")
            feeds = [[], [("demo/Old", "a"), ("demo/new", "b")], [("demo/back", "c"), ("demo/NEW", "d")]]
            result = weekly.candidates(feeds, weekly.recent_repos(path, DAY))
            self.assertEqual(result, {"demo/back": "c", "demo/new": "b"})

    def test_rules(self):
        self.assertEqual(len(weekly.shortlist(ITEMS)), 6)
        with self.assertRaises(RuntimeError):
            weekly.shortlist({})

    def test_reject_invalid_model_selection(self):
        for change in ({"repo": "demo/unknown"}, {"repo": "demo/app2"}, {"summary": "字" * 36},
                       {"group": 4}, {"feature": "点击 https://example.org"}, {"summary": "<img>图片"}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                weekly.validate([{**ROWS[0], **change}] + ROWS[1:], ITEMS)

    @patch("generate_weekly.urlopen")
    def test_model_format(self, request):
        response = {"candidates": [{"content": {"parts": [{"text": json.dumps(ROWS)}]}}]}
        request.return_value.__enter__.return_value.read.return_value = json.dumps(response).encode()
        text = weekly.render(DAY, weekly.gemini(ITEMS, "dummy"))
        self.assertIn("category: tools", text)
        self.assertIn("draft: false", text)
        self.assertEqual(text.count("### ["), 6)
        self.assertEqual(text.count("**核心亮点**"), 6)
        for title in weekly.GROUPS:
            self.assertIn(f"## {title}", text)

    @patch("generate_weekly.gemini", side_effect=TimeoutError)
    @patch("generate_weekly.fetch", return_value=list(ITEMS.items()))
    @patch.dict("os.environ", {"GEMINI_API_KEY": "dummy", "GITHUB_OUTPUT": ""})
    def test_fallback_and_no_overwrite(self, fetch, gemini):
        with TemporaryDirectory() as directory, patch.object(sys, "argv", [
                "generate_weekly.py", "--date", str(DAY), "--output-dir", directory]):
            with patch("builtins.print"):
                weekly.main()
            file = Path(directory) / f"github-weekly-{DAY}.md"
            self.assertIn("desktop tool for testing", file.read_text())
            file.write_text("人工修改")
            with self.assertRaises(FileExistsError):
                weekly.main()
            self.assertEqual(file.read_text(), "人工修改")

    def test_plain_text(self):
        text = weekly.plain("使用 [link](url)\n<script>内容</script>\n## 标题")
        for token in ("<", "[", "\n"):
            self.assertNotIn(token, text)

    @patch("generate_weekly.gemini", side_effect=TimeoutError)
    @patch("generate_weekly.fetch", return_value=list(ITEMS.items()))
    @patch.dict("os.environ", {"GEMINI_API_KEY": "dummy"})
    def test_preview_cannot_silently_fall_back(self, fetch, gemini):
        with TemporaryDirectory() as directory, patch.object(sys, "argv", [
                "generate_weekly.py", "--require-gemini", "--output-dir", directory]):
            with self.assertRaisesRegex(RuntimeError, "TimeoutError"):
                weekly.main()
            self.assertFalse(list(Path(directory).iterdir()))


if __name__ == "__main__":
    if sys.argv[1:] == ["--sample"]:
        sample = date(2000, 1, 7)
        with (weekly.POSTS / f"github-weekly-{sample}.md").open("x", encoding="utf-8") as file:
            file.write(weekly.render(sample, weekly.validate(ROWS, ITEMS)))
    else:
        unittest.main()
