import requests
import numpy as np

OLLAMA_EMBED_URL = "http://localhost:11434/api/embeddings"
EMBED_MODEL = "nomic-embed-text"

def embed_text(texts):
    embeddings = []

    for text in texts:
        res = requests.post(
            OLLAMA_EMBED_URL,
            json={
                "model": EMBED_MODEL,
                "prompt": text
            }
        )
        res.raise_for_status()
        embeddings.append(res.json()["embedding"])

    return np.array(embeddings).astype("float32")
