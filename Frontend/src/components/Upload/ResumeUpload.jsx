import { useState } from "react";
import API from "../../services/api";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const uploadResume = async () => {
    if (!file) return;

    setStatus("Uploading...");

    try {
      const formData = new FormData();
      formData.append("file", file);

      await API.post("/upload", formData);

      setStatus("Resume processed successfully ✅");
    } catch (err) {
      setStatus("Upload failed ❌");
    }
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Resume Upload</h2>

      <label className="flex-1 flex flex-col items-center justify-center
        border-2 border-dashed border-white/30 rounded-xl cursor-pointer
        hover:border-indigo-400 hover:bg-indigo-400/5 transition-all">

        <input
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <p className="text-sm text-gray-300">
          Click to upload or drag & drop
        </p>
        <p className="text-xs text-gray-400 mt-1">PDF only</p>
      </label>

      {file && (
        <p className="mt-3 text-sm text-gray-300">
          Selected: {file.name}
        </p>
      )}

      {status && (
        <p className="mt-2 text-sm text-indigo-400">{status}</p>
      )}

      <button
        onClick={uploadResume}
        className="mt-4 bg-indigo-500 hover:bg-indigo-600 transition rounded-xl py-2 font-medium hover:shadow-lg hover:shadow-indigo-500/30"
      >
        Process Resume
      </button>
    </div>
  );
}
