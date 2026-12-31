# -*- coding: utf-8 -*-
"""
通用采集器骨架：搜索 -> 列表 -> 详情/问答 -> 落盘。
依赖：pip install playwright jieba scikit-learn pandas
启动浏览器：playwright install chromium

用法：
    python crawl.py --platform jd --limit 20
    python crawl.py --platform amazon --limit 20
"""
import argparse
import json
import random
import time
from pathlib import Path

from config import DATA_DIR, PLATFORMS, RAW_DIR, build_search_terms, USER_AGENT


class BaseCrawler:
    """平台采集基类：子类实现 parse_search / parse_item_qa。"""

    def __init__(self, platform: str, limit: int):
        self.cfg = PLATFORMS[platform]
        self.platform = platform
        self.limit = limit
        self.count = 0
        Path(RAW_DIR).mkdir(parents=True, exist_ok=True)
        Path(f"{DATA_DIR}/qa").mkdir(parents=True, exist_ok=True)

    # ---- 基类工具 ----
    def sleep(self):
        lo, hi = self.cfg["delay"]
        time.sleep(random.uniform(lo, hi))

    def save_raw(self, name: str, html: str):
        path = Path(RAW_DIR) / f"{self.platform}_{name}.html"
        path.write_text(html, encoding="utf-8")
        return path

    def save_qa(self, records):
        path = Path(f"{DATA_DIR}/qa") / f"{self.platform}.jsonl"
        with path.open("a", encoding="utf-8") as f:
            for r in records:
                f.write(json.dumps(r, ensure_ascii=False) + "\n")

    # ---- 子类实现 ----
    def parse_search(self, html):  # -> [商品链接/ID 列表]
        raise NotImplementedError

    def parse_item_qa(self, html, product_name):  # -> [{question, answer, answer_source}]
        raise NotImplementedError


class PlaywrightCrawler(BaseCrawler):
    """Playwright 版：处理动态渲染页面。"""

    def run(self, search_terms, cookie_file=None):
        from playwright.sync_api import sync_playwright

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            ctx_kwargs = {"user_agent": USER_AGENT}
            if cookie_file and Path(cookie_file).exists():
                # 加载登录态 cookie：data/cookies/{platform}.json（storage_state 格式）
                ctx_kwargs["storage_state"] = cookie_file
                print(f"已加载登录态: {cookie_file}")
            ctx = browser.new_context(**ctx_kwargs)
            page = ctx.new_page()
            for kw in search_terms[: self.limit]:
                if self.count >= self.cfg["daily_cap"]:
                    print("达到每日上限，停止")
                    break
                # 1) 搜索
                url = self.cfg["search_url"].format(kw=kw)
                page.goto(url, timeout=60000)
                self.sleep()
                items = self.parse_search(page.content())
                # 2) 逐个商品采集问答
                for item_id, title in items[: 10]:
                    item_url = self.cfg["item_url"].format(sku=item_id)
                    page.goto(item_url, timeout=60000)
                    self.sleep()
                    html = page.content()
                    self.save_raw(f"{item_id}", html)
                    qa = self.parse_item_qa(html, title)
                    if qa:
                        self.save_qa([
                            {
                                "id": f"qa_{self.count}",
                                "platform": self.platform,
                                "product": title,
                                "category": "",       # 由 analyze_qa.py 归类
                                "question": q["question"],
                                "answer": q["answer"],
                                "answer_source": q.get("answer_source", "unknown"),
                                "confidence": q.get("confidence", 0.5),
                                "collected_at": time.strftime("%Y-%m-%d"),
                            }
                            for q in qa
                        ])
                        self.count += len(qa)
                        print(f"[{self.platform}] {title[:20]} +{len(qa)} 条")
            browser.close()


# ---- 京东示例：问答区解析（需按实际 DOM 校准选择器）----
class JDCrawler(PlaywrightCrawler):
    def parse_search(self, html):
        import re
        # 京东搜索结果商品链接形如 //item.jd.com/100012.html
        ids = re.findall(r"item\.jd\.com/(\d+)\.html", html)
        titles = re.findall(r"<em>([^<]+)</em>", html)[: len(ids)]
        return list(zip(dict.fromkeys(ids), titles))

    def parse_item_qa(self, html, product_name):
        from bs4 import BeautifulSoup
        soup = BeautifulSoup(html, "html.parser")
        qa = []
        # 京东问答区 DOM 会变动，此处按常见结构解析；上线前用真实页面校准
        for block in soup.select(self.cfg["qa_selector"]):
            q = block.select_one(".q-text, .question")
            a = block.select_one(".a-text, .answer")
            if q and a:
                qa.append({
                    "question": q.get_text(strip=True),
                    "answer": a.get_text(strip=True),
                    "answer_source": "merchant",
                    "confidence": 0.8,
                })
        return qa


# ---- Amazon 示例：Q&A 板块 ----
class AmazonCrawler(PlaywrightCrawler):
    def parse_search(self, html):
        import re
        asins = re.findall(r"/dp/([A-Z0-9]{10})", html)
        return [(a, "") for a in dict.fromkeys(asins)]

    def parse_item_qa(self, html, product_name):
        from bs4 import BeautifulSoup
        soup = BeautifulSoup(html, "html.parser")
        qa = []
        for block in soup.select(self.cfg["qa_selector"]):
            q = block.select_one("span.a-text-bold")
            a = block.select_one("div.a-expander-content, p")
            if q and a:
                qa.append({
                    "question": q.get_text(strip=True),
                    "answer": a.get_text(strip=True),
                    "answer_source": "buyer",
                    "confidence": 0.6,
                })
        return qa


CRAWLERS = {"jd": JDCrawler, "1688": PlaywrightCrawler, "amazon": AmazonCrawler}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--platform", required=True, choices=list(PLATFORMS))
    ap.add_argument("--limit", type=int, default=20, help="搜索词数量")
    ap.add_argument("--cookie", default=None,
                    help="登录态 cookie 文件（storage_state JSON），京东等强反爬平台必需")
    args = ap.parse_args()

    crawler = CRAWLERS[args.platform](args.platform, args.limit)
    terms = build_search_terms()
    cookie_file = args.cookie or f"{DATA_DIR}/cookies/{args.platform}.json"
    print(f"平台={args.platform} 搜索词={len(terms)} 本次采集={args.limit}")
    crawler.run(terms, cookie_file=cookie_file)


if __name__ == "__main__":
    main()
