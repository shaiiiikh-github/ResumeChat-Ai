import faiss
import numpy as np
from services.embeddings import embed_text

class ResumeRAG:
    def __init__(self):
        self.index = None
        self.chunks = []

    def chunk_text(self, text, chunk_size=500, overlap=100):
        words = text.split()
        chunks = []

        i = 0
        while i < len(words):
            chunk = words[i:i + chunk_size]
            chunks.append(" ".join(chunk))
            i += chunk_size - overlap

        return chunks

    def build_index(self, resume_text):
        self.chunks = self.chunk_text(resume_text)
        vectors = embed_text(self.chunks)

        dim = vectors.shape[1]
        self.index = faiss.IndexFlatL2(dim)
        self.index.add(vectors)

    def retrieve(self, question, k=3):
        q_vector = embed_text([question])
        _, indices = self.index.search(q_vector, k)

        return [self.chunks[i] for i in indices[0]]
