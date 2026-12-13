import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ResumeUpload.css";

const API = "http://localhost:5000/api/resumes";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  };

  const fetchResumes = async () => {
    try {
      const response = await axios.get(`${API}/my-resumes`, {
        headers: authHeaders,
      });

      setResumes(response.data.resumes || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load resumes."
      );
    }
  };

  useEffect(() => {
    if (token) {
      fetchResumes();
    } else {
      setError("Please login to access your resumes.");
    }
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a PDF file first.");
      return;
    }

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const formData = new FormData();
      formData.append("resume", file);

      await axios.post(`${API}/upload`, formData, {
        headers: {
          ...authHeaders,
          "Content-Type": "multipart/form-data",
        },
      });

      setFile(null);
      e.target.reset();

      await fetchResumes();
      alert("Resume uploaded successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message || "Resume upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async (resumeId) => {
    try {
      setAnalyzing(resumeId);
      setError("");
      setAnalysis(null);

      const response = await axios.post(
        `${API}/${resumeId}/analyze`,
        {},
        { headers: authHeaders }
      );

      const data = response.data.analysis || response.data;
      setAnalysis(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Resume analysis failed."
      );
    } finally {
      setAnalyzing("");
    }
  };

  return (
    <div className="resume-page">

      <section className="resume-hero">
        <div>
          <span className="resume-eyebrow">
            SKILLMATCH AI • SMART RESUME ANALYZER
          </span>

          <h1>Analyze Your Resume with AI ✨</h1>

          <p>
            Upload your resume and get AI-powered insights,
            skills analysis and career recommendations.
          </p>
        </div>
      </section>

      {error && (
        <div className="resume-error">
          {error}
        </div>
      )}

      <section className="resume-upload-card">

        <div className="resume-section-heading">
          <span className="resume-eyebrow">UPLOAD DOCUMENT</span>
          <h2>Upload Your Resume</h2>
          <p>Choose your resume in PDF format.</p>
        </div>

        <form onSubmit={handleUpload}>
          <label className="resume-dropzone">
            <div className="resume-upload-icon">📄</div>

            <h3>
              {file ? file.name : "Choose your PDF resume"}
            </h3>

            <p>Click here to select your file</p>

            <span>PDF only • Maximum size 5 MB</span>

            <input
              type="file"
              accept=".pdf,application/pdf"
              onChange={(e) => {
                setFile(e.target.files[0] || null);
                setError("");
              }}
              hidden
            />
          </label>

          <button
            type="submit"
            className="resume-upload-button"
            disabled={loading || !file}
          >
            {loading ? "Uploading..." : "Upload Resume →"}
          </button>
        </form>
      </section>

      <section className="resume-list-section">

        <div className="resume-section-heading">
          <span className="resume-eyebrow">YOUR DOCUMENTS</span>
          <h2>My Uploaded Resumes</h2>
          <p>Manage and analyze your uploaded resumes.</p>
        </div>

        {resumes.length === 0 ? (
          <div className="resume-empty">
            <div>📂</div>
            <h3>No resumes uploaded yet</h3>
            <p>Upload your first resume to get started.</p>
          </div>
        ) : (
          <div className="resume-list">

            {resumes.map((resume) => (
              <article className="resume-item" key={resume._id}>

                <div className="resume-file-info">
                  <div className="resume-file-icon">📄</div>

                  <div>
                    <h3>{resume.fileName}</h3>
                    <p>
                      {resume.fileType || "PDF"} •{" "}
                      {resume.createdAt
                        ? new Date(resume.createdAt).toLocaleDateString()
                        : "Uploaded"}
                    </p>
                  </div>
                </div>

                <button
                  className="resume-analyze-button"
                  onClick={() => handleAnalyze(resume._id)}
                  disabled={analyzing === resume._id}
                >
                  {analyzing === resume._id
                    ? "Analyzing..."
                    : "✦ Analyze with AI"}
                </button>

              </article>
            ))}

          </div>
        )}
      </section>

      {analysis && (
        <section className="resume-analysis">

          <div className="resume-section-heading">
            <span className="resume-eyebrow">GEMINI AI REPORT</span>
            <h2>Your Resume Analysis ✨</h2>
            <p>AI-powered feedback on your resume.</p>
          </div>

          <div className="analysis-summary">
            <h3>Professional Summary</h3>
            <p>{analysis.summary || "No summary available."}</p>
          </div>

          <div className="analysis-grid">

            <div className="analysis-card">
              <h3>💡 Skills Identified</h3>
              <div className="analysis-tags">
                {(analysis.skills || []).map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            </div>

            <div className="analysis-card">
              <h3>🎯 Recommended Roles</h3>
              <ul>
                {(analysis.recommendedRoles || []).map((role, index) => (
                  <li key={index}>{role}</li>
                ))}
              </ul>
            </div>

            <div className="analysis-card">
              <h3>💪 Your Strengths</h3>
              <ul>
                {(analysis.strengths || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="analysis-card">
              <h3>🚀 Areas to Improve</h3>
              <ul>
                {(analysis.improvements || []).map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

          </div>

          <div className="analysis-details">
            <h3>Resume Details</h3>

            <p>
              <strong>Education Found:</strong>{" "}
              {analysis.educationFound || "Not specified"}
            </p>

            <p>
              <strong>Experience Found:</strong>{" "}
              {analysis.experienceFound || "Not specified"}
            </p>

            <p>
              <strong>Total Words:</strong>{" "}
              {analysis.totalWords ?? "Not available"}
            </p>
          </div>

          {analysis.extractedText && (
            <details className="extracted-text">
              <summary>View Extracted Resume Text</summary>
              <p>{analysis.extractedText}</p>
            </details>
          )}

        </section>
      )}

    </div>
  );
}

export default ResumeUpload;