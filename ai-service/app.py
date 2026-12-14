import os
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from services.retrieval import search
from services.llm import ask_llm

load_dotenv()
app = Flask(__name__)
CORS(app, origins=[os.getenv("BACKEND_ORIGIN", "http://localhost:5000")])

NOT_FOUND = ("I don't have that information in the college knowledge base. "
             "Please reach out via the Contact page or email the college office.")

@app.get("/health")
def health():
    return jsonify(status="ok", mode="llm" if os.getenv("LLM_API_KEY") else "demo")

@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    knowledge = data.get("knowledge") or []
    if not message or len(message) > 500:
        return jsonify(message="Message must be 1-500 characters"), 400
    hits = search(message, knowledge)
    if not hits:
        return jsonify(reply=NOT_FOUND, links=[{"label": "Contact Us", "path": "/contact"}], mode="none")
    links, seen = [], set()
    for h in hits:
        if h.get("link") and h["link"] not in seen:
            seen.add(h["link"]); links.append({"label": h["title"], "path": h["link"]})
    reply, mode = None, "demo"
    try:
        reply = ask_llm(message, hits)
        if reply: mode = "llm"
    except Exception as e:  # fall back to demo mode on any LLM failure
        app.logger.warning("LLM call failed: %s", e)
    if not reply:
        reply = "\n\n".join(h["content"] for h in hits[:2])
    return jsonify(reply=reply, links=links, mode=mode)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 8000)))
