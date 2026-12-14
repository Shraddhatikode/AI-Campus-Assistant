import re

STOP = set("the a an is are of to for in on and or do does how what which can i you me my your about tell with at it be".split())

def tokens(text):
    return {w for w in re.findall(r"[a-z0-9]+", text.lower()) if w not in STOP and len(w) > 1}

def search(question, knowledge, top=3):
    q = tokens(question)
    scored = []
    for item in knowledge:
        words = tokens(item.get("title", "") + " " + item.get("category", "") + " " + item.get("content", ""))
        title = tokens(item.get("title", ""))
        score = len(q & words) + 2 * len(q & title)
        if score > 0:
            scored.append((score, item))
    scored.sort(key=lambda x: -x[0])
    return [i for _, i in scored[:top]]
