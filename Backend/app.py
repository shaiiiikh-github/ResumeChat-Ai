from flask import Flask, request, jsonify
from flask_cors import CORS

from services.pdf_parser import extract_text_from_pdf
from services.rag import ResumeRAG
from services.ai_service import answer_with_context

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})

rag = ResumeRAG()
RESUME_TEXT = ""


@app.route("/", methods=["GET"])
def health():
    return "Backend running 🚀"


@app.route("/api/upload", methods=["POST"])
def upload_resume():
    global RESUME_TEXT

    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    RESUME_TEXT = extract_text_from_pdf(file)
    rag.build_index(RESUME_TEXT)  # 🔥 BUILD VECTOR INDEX

    return jsonify({"message": "Resume indexed successfully"}), 200


@app.route("/api/chat", methods=["POST"])
def chat():
    if rag.index is None:
        return jsonify({"error": "No resume uploaded yet"}), 400

    data = request.get_json()
    question = data.get("question")

    if not question:
        return jsonify({"error": "Question is required"}), 400

    context = rag.retrieve(question)
    answer = answer_with_context(context, question)

    return jsonify({"answer": answer}), 200


if __name__ == "__main__":
    app.run(debug=True)
