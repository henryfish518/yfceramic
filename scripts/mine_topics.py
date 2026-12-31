# -*- coding: utf-8 -*-
"""
选题挖掘：读取 data/qa/*.jsonl，主题归类 -> 问题聚类 -> 生成文章选题库。
依赖：pip install jieba scikit-learn pandas
用法：python mine_topics.py
"""
import json
import re
from collections import Counter
from pathlib import Path

import jieba
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer

# 专业词典：避免"氮化铝"被切成"氮化"+"铝"导致标题截断
for _w in ["氮化铝", "氧化铝", "氮化硅", "LTCC", "HTCC", "陶瓷基板", "金属化", "导热系数", "尺寸公差", "最小起订量", "共晶焊接", "回流焊"]:
    jieba.add_word(_w)

QA_DIR = Path("data/qa")
OUT_DIR = Path("data/articles")
OUT_DIR.mkdir(parents=True, exist_ok=True)

STOP = set("的 了 是 在 我 有 和 就 不 人 都 一 一个 上 也 很 到 说 要 去 你 会 着 没有 看 好 自己 这 那".split())

# ---- 清洗（与 analyze_qa.py 一致）----
def clean(text: str) -> str:
    text = re.sub(r"\s+", "", text or "")
    text = re.sub(r"(亲|您好|感谢|请问一下|麻烦问一下)", "", text)
    return text.strip()

def load_all():
    rows = []
    for f in QA_DIR.glob("*.jsonl"):
        for line in f.read_text(encoding="utf-8").splitlines():
            if line.strip():
                rows.append(json.loads(line))
    df = pd.DataFrame(rows)
    df["question"] = df["question"].map(clean)
    df = df[df["question"].str.len() > 4]
    df = df.drop_duplicates(subset=["platform", "question"])
    return df

# ---- 主题映射（六大主题，与 analyze_qa.py / faq.ts 对齐）----
TOPIC_KEYWORDS = {
    "热性能": ["导热", "耐温", "温度", "热膨胀", "散热", "热阻", "工作温度", "多少度", "耐高温", "承受"],
    "尺寸精度": ["公差", "尺寸", "精度", "厚度", "平面度", "定制尺寸"],
    "定制与打样": ["定制", "打样", "开模", "图纸", "来样", "MOQ", "起订"],
    "交期与供货": ["交期", "发货", "现货", "供货", "批量", "库存"],
    "焊接工艺": ["焊接", "钎焊", "共烧", "金属化", "镀层", "可焊性"],
    "可靠性与认证": ["老化", "寿命", "认证", "可靠性", "检测", "RoHS", "质量"],
}

COMMERCIAL_WORDS = ["定制", "打样", "交期", "MOQ", "起订", "报价", "多少钱", "现货"]
TECH_WORDS = ["温度", "导热", "公差", "焊接", "金属化", "认证"]

TYPE_RULES = [
    ("选型", ["怎么选", "哪个好", "区别", "对比", "还是"]),
    ("工艺", ["焊接", "钎焊", "金属化", "烧结", "镀层"]),
    ("采购", ["MOQ", "起订", "交期", "打样", "定制", "现货", "报价"]),
    ("认证", ["认证", "检测", "RoHS", "追溯", "质量"]),
    ("热设计", ["导热", "散热", "热阻", "膨胀", "耐温"]),
]

def classify_topic(q: str) -> str:
    for topic, kws in TOPIC_KEYWORDS.items():
        if any(k in q for k in kws):
            return topic
    return "其他"

def classify_type(q: str) -> str:
    for label, kws in TYPE_RULES:
        if any(k in q for k in kws):
            return label
    return "技术问答"

# ---- 标题生成：疑问句 -> 陈述句（按主题模板，人工审校兜底）----
TITLE_TEMPLATES = {
    "热性能": "{kw}极限解析：连续工作温度、降额设计与实测要点",
    "尺寸精度": "{kw}公差怎么做：烧结件与精加工件的精度边界",
    "定制与打样": "{kw}全流程：从图纸确认到首批量产的时间与成本",
    "交期与供货": "{kw}交期真相：现货、定制与加急生产的真实周期",
    "焊接工艺": "{kw}工艺指南：金属化选型与焊点可靠性验证",
    "可靠性与认证": "{kw}认证与追溯：出货文件清单与批次管理",
    "其他": "{kw}详解：买家最关心的选型与采购问题",
}

def gen_title(topic: str, kw: str) -> str:
    return TITLE_TEMPLATES.get(topic, TITLE_TEMPLATES["其他"]).format(kw=kw)

BAD_WORDS = set("这个 可以 多少 要求 怎么 什么 请问 一下 呢 吧 吗 能 会 有 是 的 了 在 我 你 他 她 它 工艺 详解 问题".split())

def pick_keyword(words: list, topic: str = "") -> str:
    """簇内 TF-IDF 最高的实义词作为标题关键词（优先取长度>=3 的中文实义词，过滤虚词与主题名重复词）。"""
    for w in sorted(words, key=len, reverse=True):
        if len(w) >= 3 and any("\u4e00" <= ch <= "\u9fff" for ch in w) and w not in STOP and w not in BAD_WORDS and w != topic:
            return w
    for w in words:
        if len(w) >= 2 and any("\u4e00" <= ch <= "\u9fff" for ch in w) and w not in STOP and w not in BAD_WORDS and w != topic:
            return w
    return "陶瓷基板"

# ---- 主流程 ----
def main():
    df = load_all()
    print(f"清洗后问答 {len(df)} 条")
    if df.empty:
        print("data/qa 为空：请先运行 crawl.py 采集 + analyze_qa.py 清洗")
        return

    df["topic"] = df["question"].map(classify_topic)
    df["type"] = df["question"].map(classify_type)

    topics = []
    for topic, g in df.groupby("topic"):
        docs = [" ".join(w for w in jieba.cut(q) if w not in STOP and len(w) > 1) for q in g["question"]]
        if len(docs) < 2:
            continue
        vec = TfidfVectorizer(max_features=200)
        v = vec.fit_transform(docs)
        n = min(5, max(2, len(docs) // 3))
        km = KMeans(n_clusters=n, n_init=5, random_state=42).fit(v)
        words = vec.get_feature_names_out()

        for c in range(n):
            idx = g.index[km.labels_ == c].tolist()
            sub = g.loc[idx]
            kw = pick_keyword(words[km.cluster_centers_[c].argsort()[::-1][:3]].tolist(), topic)
            titles = gen_title(topic, kw)
            qs = sub["question"].value_counts().head(5).index.tolist()
            topics.append({
                "topic": topic,
                "type": sub["question"].map(classify_type).mode().iat[0],
                "cluster_question": qs[0],
                "related_questions": " | ".join(qs),
                "article_title": titles,
                "keywords": kw,
                "question_count": len(sub),
                "platform_count": sub["platform"].nunique(),
            })

    tdf = pd.DataFrame(topics)
    if tdf.empty:
        print("未产出选题：各主题问题数不足（每主题至少 2 条才能聚类），请先扩充采集数据")
        return

    # ---- 优先级评分 ----
    max_q = max(tdf["question_count"]) or 1
    max_p = max(tdf["platform_count"]) or 1
    tdf["priority"] = (
        40 * (tdf["question_count"] / max_q)
        + 25 * (tdf["platform_count"] / max_p)
        + tdf["type"].map(lambda t: 20 if t in ("采购", "选型") else (10 if t in ("工艺", "热设计") else 5))
        + tdf["related_questions"].str.count(r"\|").map(lambda n: 15 if n >= 4 else (10 if n >= 2 else 5))
    ).round(1)
    tdf = tdf.sort_values("priority", ascending=False).reset_index(drop=True)
    tdf.insert(0, "id", [f"T{i+1:03d}" for i in range(len(tdf))])

    out = OUT_DIR / "选题库.csv"
    tdf.to_csv(out, index=False, encoding="utf-8-sig")
    print(f"\n选题库 {len(tdf)} 条已输出：{out}")
    cols = ["id", "topic", "type", "article_title", "question_count", "platform_count", "priority"]
    print(tdf[cols].head(20).to_string(index=False))

if __name__ == "__main__":
    main()
