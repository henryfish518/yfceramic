# -*- coding: utf-8 -*-
"""登录态获取器：打开有头浏览器，手动登录平台后自动保存 cookie。

用法：
    python get_cookie.py --platform jd
浏览器会弹出，请在里面完成登录（扫码/密码均可）。
检测到登录成功后自动保存到 data/cookies/{platform}.json 并关闭。

京东登录态有效期一般 7~30 天，过期后重跑本脚本即可。
"""
import argparse
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

PLATFORM_URLS = {
    "jd": "https://search.jd.com/Search?keyword=%E9%99%B6%E7%93%B7%E5%9F%BA%E6%9D%BF&enc=utf-8",
    "1688": "https://s.1688.com/selloffer/offer_search.htm?keywords=%E9%99%B6%E7%93%B7%E5%9F%BA%E6%9D%BF",
    "amazon": "https://www.amazon.com/s?k=ceramic+substrate",
}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--platform", required=True, choices=list(PLATFORM_URLS))
    args = ap.parse_args()

    out = Path(f"data/cookies/{args.platform}.json")
    out.parent.mkdir(parents=True, exist_ok=True)

    print(f"正在打开浏览器，请手动完成【{args.platform}】登录（10 分钟内）...")
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        ctx = browser.new_context()
        page = ctx.new_page()
        page.goto(PLATFORM_URLS[args.platform], timeout=60000)

        deadline = time.time() + 600
        logged_in = False
        while time.time() < deadline:
            time.sleep(5)
            try:
                title = page.title()
            except Exception:
                continue  # 页面跳转中，跳过本轮
            # 登录成功的标志：页面不再是登录/验证墙，且内容量够大
            if "登录" not in title and "验证" not in title:
                try:
                    html_len = len(page.content())
                except Exception:
                    continue  # 页面跳转中
                if html_len > 100000:
                    logged_in = True
                    break
            print(f"等待登录中... ({int(deadline - time.time())}s 剩余) 当前标题: {title[:30]}")

        if logged_in:
            ctx.storage_state(path=str(out))
            print(f"登录态已保存: {out}")
        else:
            print("超时未检测到登录，未保存。")
        browser.close()


if __name__ == "__main__":
    main()
