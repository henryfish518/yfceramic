# -*- coding: utf-8 -*-
"""
问答分析：读取 data/qa/*.jsonl，清洗去重 -> 主题聚类 -> 高频问题 Top50。
依赖：pip install jieba scikit-learn pandas
用法：python analyze_qa.py
"""
import json
import re
from collections import Counter
from pathlib import Path

import jieba
import jieba.analyse
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.feature_extraction.text import TfidfVectorizer

QA_DIR = Path("data/qa")
STOP = set("的 了 是 在 我 有 和 就 不 人 都 一 一个 上 也 很 到 说 要 去 你 会 着 没有 看 好 自己 这 那".split())

# ---- 清洗 ----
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
    df["answer"] = df["answer"].map(clean)
    df = df[df["question"].str.len() > 4]          # 过滤无效问题
    df = df.drop_duplicates(subset=["platform", "question"])  # 平台内去重
    return df

# ---- 主题关键词（人工维护，随采集扩充）----
TOPIC_KEYWORDS = {
    "热性能": ["导热", "耐温", "温度", "热膨胀", "散热", "热阻"],
    "尺寸精度": ["公差", "尺寸", "精度", "厚度", "平面度", "定制尺寸"],
    "定制与打样": ["定制", "打样", "开模", "图纸", "来样", "MOQ", "起订"],
    "交期与供货": ["交期", "发货", "现货", "供货", "批量", "库存"],
    "焊接工艺": ["焊接", "钎焊", "共烧", "金属化", "镀层", "可焊性"],
    "可靠性与认证": ["老化", "寿命", "认证", "可靠性", "检测", "RoHS", "质量"],
}

def classify_topic(question: str):
    for topic, kws in TOPIC_KEYWORDS.items():
        if any(k in question for k in kws):
            return topic
    return "其他"

# ---- 主流程 ----
def main():
    df = load_all()
    print(f"清洗后问答 {len(df)} 条")
    if df.empty:
        return

    # 1) 主题归类
    df["topic"] = df["question"].map(classify_topic)
    print("\n主题分布：")
    print(df["topic"].value_counts().to_string())

    # 2) TF-IDF 高频疑问词
    jieba.initialize()
    docs = [" ".join(w for w in jieba.cut(q) if w not in STOP and len(w) > 1) for q in df["question"]]
    vec = TfidfVectorizer(max_features=500)
    X = vec.fit_transform(docs)
    words = vec.get_feature_names_out()
    tfidf_avg = X.mean(axis=0).A1
    top_words = sorted(zip(words, tfidf_avg), key=lambda x: -x[1])[:30]
    print("\n高频疑问词 Top30：")
    for w, s in top_words:
        print(f"  {w}: {s:.3f}")

    # 3) 问题聚类（每主题取代表问题，相似问题聚合）
    top50 = []
    for topic, g in df.groupby("topic"):
        v = TfidfVectorizer(max_features=200).fit_transform(
            [" ".join(w for w in jieba.cut(q) if w not in STOP and len(w) > 1) for q in g["question"]]
        )
        n = min(5, max(2, len(g) // 3))
        km = KMeans(n_clusters=n, n_init=5, random_state=42).fit(v)
        centers = km.cluster_centers_.argsort()[:, ::-1]
        for c in range(n):
            idx = g.index[km.labels_ == c].tolist()
            rep = g.loc[idx, "question"].value_counts().index[0]
            ans = g.loc[idx, "answer"].value_counts().index[0]
            top50.append({
                "topic": topic, "question": rep, "answer": ans[:120],
                "count": len(idx), "platform": "/".join(g.loc[idx, "platform"].unique()),
            })

    out = Path("data/topics"); out.mkdir(parents=True, exist_ok=True)
    tdf = pd.DataFrame(top50).sort_values("count", ascending=False).head(50)
    tdf.to_csv(out / "top50.csv", index=False, encoding="utf-8-sig")
    print(f"\nTop50 高频问题已输出：{out/'top50.csv'}")
    print(tdf[["topic", "question", "count"]].head(15).to_string(index=False))

if __name__ == "__main__":
    main()
