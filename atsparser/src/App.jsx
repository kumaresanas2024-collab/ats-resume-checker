import React, { useState } from "react";
import axios from "axios";
import ResultDisplay from "./components/ResultDisplay";
import CircularProgressWithLabel from "./components/CircularProgressWithLabel.";

function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("resume", file);

    setLoading(true);
    setProgress(0);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (event) => {
          if (event.total) {
            const percent = Math.round((event.loaded * 100) / event.total);
            setProgress(percent);
          }
        },
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>ATS Resume Checker</h1>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button
        onClick={handleUpload}
        style={{ margin: "10px", padding: "10px" }}
        disabled={!file || loading}
      >
        Upload
      </button>
      <button
  onClick={() => {
    window.open("http://localhost:5000/download-sample", "_blank");
  }}
>
  Download Sample ATS Resume
</button>

      {loading && (
        <div style={{ marginTop: "20px" }}>
          <CircularProgressWithLabel value={progress} />
        </div>
      )}

      <ResultDisplay result={result} />
    </div>
  );
}

export default App;
