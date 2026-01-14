import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "llama3"

def answer_with_context(context_chunks, question):
    context = "\n\n".join(context_chunks)

    prompt = f"""
You are an AI Resume Assistant.

Rules:
- Answer ONLY using the context below.
- If the answer is not present, say exactly:
  "This information is not present in the resume."
- Format answers clearly using:
  - Headings
  - Bullet points
  - Short paragraphs
- Do NOT add any external information.
- Be concise and professional.

Context:
{context}

Question:
{question}

Answer format example:
### Section Title
- Point 1
- Point 2
"""

    res = requests.post(
        OLLAMA_URL,
        json={
            "model": MODEL_NAME,
            "prompt": prompt,
            "stream": False
        },
        timeout=120
    )

    res.raise_for_status()
    return res.json()["response"].strip()
