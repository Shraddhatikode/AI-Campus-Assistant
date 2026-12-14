import os
import requests

SYSTEM = ("You are the CampusConnect AI college assistant. Answer ONLY using the provided college information. "
          "If the answer is not in it, say you don't have that information and suggest contacting the college. Never invent facts. Be concise.")

def ask_llm(question, context_items):
    key = os.getenv("LLM_API_KEY")
    if not key:
        return None
    context = "\n\n".join(f"[{i['title']}] {i['content']}" for i in context_items)
    r = requests.post(
        os.getenv("LLM_API_URL", "https://api.anthropic.com/v1/messages"),
        headers={"x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json"},
        json={"model": os.getenv("LLM_MODEL", "claude-haiku-4-5"), "max_tokens": 400, "system": SYSTEM,
              "messages": [{"role": "user", "content": f"College information:\n{context}\n\nQuestion: {question}"}]},
        timeout=15)
    r.raise_for_status()
    return r.json()["content"][0]["text"]
