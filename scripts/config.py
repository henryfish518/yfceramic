# -*- coding: utf-8 -*-
"""采集配置：关键词、平台入口、频率与合规参数。"""

# ===== 关键词矩阵：产品线 × 疑问词 =====
PRODUCT_SEEDS = [
    "陶瓷基板", "氮化铝陶瓷", "氧化铝陶瓷基板", "LTCC陶瓷", "陶瓷封装",
    "陶瓷加热片", "陶瓷绝缘子", "HTCC陶瓷", "陶瓷定制件", "陶瓷PCB基板",
]
QUESTION_SEEDS = [
    "耐高温", "导热系数", "尺寸公差", "可以定制吗", "最小起订量",
    "交期", "打样", "焊接", "耐腐蚀", "可靠性", "导热", "绝缘",
]

# 生成搜索词：种子词 + 疑问词的组合
def build_search_terms():
    terms = []
    for p in PRODUCT_SEEDS:
        terms.append(p)                      # 纯产品词
        for q in QUESTION_SEEDS[:5]:         # 每个产品配 5 个疑问词
            terms.append(f"{p} {q}")
    return terms

# ===== 平台配置 =====
PLATFORMS = {
    "jd": {
        "name": "京东",
        "search_url": "https://search.jd.com/Search?keyword={kw}&enc=utf-8",
        "item_url": "https://item.jd.com/{sku}.html",
        "qa_selector": ".p-qa-list, .question-list",   # 需按实际页面校准
        "delay": (3, 8),        # 请求间隔随机区间（秒）
        "daily_cap": 200,       # 单平台每日请求上限
        "needs_login": False,
    },
    "1688": {
        "name": "1688",
        "soso_url": "https://s.1688.com/selloffer/offer_search.htm?keywords={kw}",
        "detail_url": "https://detail.1688.com/offer/{offer_id}.html",
        "qa_selector": ".detail-qa, .offer-qa",
        "delay": (4, 9),
        "daily_cap": 150,
        "needs_login": True,    # 问答区需登录态，采集需控制规模并合规
    },
    "amazon": {
        "name": "Amazon",
        "search_url": "https://www.amazon.com/s?k={kw}",
        "item_url": "https://www.amazon.com/dp/{asin}",
        "qa_selector": "#ask-product-title, .a-expander-content",
        "delay": (4, 10),
        "daily_cap": 150,
        "needs_login": False,
    },
}

# ===== 输出目录 =====
DATA_DIR = "data"
RAW_DIR = f"{DATA_DIR}/raw"
QA_DIR = f"{DATA_DIR}/qa"
TOPICS_DIR = f"{DATA_DIR}/topics"

# ===== 合规参数 =====
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)
MAX_RETRY = 3          # 失败重试次数（指数退避）
ANONYMIZE_BUYER = True # 买家昵称脱敏为 匿名买家A/B
