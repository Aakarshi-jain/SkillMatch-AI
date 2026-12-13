import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [skills, setSkills] = useState(() => {
    try {
      const saved = localStorage.getItem("resumeSkills");
      return saved ? JSON.parse(saved).join(", ") : "";
    } catch {
      return "";
    }
  });

  const [search, setSearch] = useState("");
  const [matchResults, setMatchResults] = useState({});
  const [matchingJob, setMatchingJob] = useState("");

  useEffect(() => {
    const savedSkills = skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    localStorage.setItem("resumeSkills", JSON.stringify(savedSkills));
  }, [skills]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/jobs"
        );
        setJobs(response.data.jobs || []);
      } catch (error) {
        console.error("Jobs fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleMatch = async (jobId) => {
    const userSkills = skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    if (!userSkills.length) {
      alert("Please enter your skills!");
      return;
    }

    try {
      setMatchingJob(jobId);

      const response = await axios.post(
        `http://localhost:5000/api/jobs/${jobId}/match`,
        { skills: userSkills }
      );

      setMatchResults((prev) => ({
        ...prev,
        [jobId]: response.data,
      }));
    } catch (error) {
      alert(error.response?.data?.message || "Matching failed");
    } finally {
      setMatchingJob("");
    }
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${(job.skills || []).join(" ")}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const skillCount = skills
    .split(",")
    .filter((skill) => skill.trim()).length;

  const matchedCount = Object.keys(matchResults).length;

  return (
    <div className="dashboard-page">

      <section className="dashboard-hero">
        <div>
          <span className="dashboard-eyebrow">
            SKILLMATCH AI • CAREER INTELLIGENCE
          </span>

          <h1>Find Your Next Opportunity ✨</h1>

          <p>
            Discover jobs that match your skills and build your career.
          </p>

          <a href="/resume-upload" className="hero-action">
            Analyze My Resume →
          </a>
        </div>

        <div className="hero-decoration">✦</div>
      </section>

      <div className="dashboard-stats">

        <div className="dashboard-stat">
          <div className="stat-icon purple">💼</div>
          <p>Available Jobs</p>
          <h2>{jobs.length}</h2>
          <span>Opportunities available</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-icon green">⚡</div>
          <p>Skills Added</p>
          <h2>{skillCount}</h2>
          <span>Your professional skills</span>
        </div>

        <div className="dashboard-stat">
          <div className="stat-icon orange">🎯</div>
          <p>Jobs Matched</p>
          <h2>{matchedCount}</h2>
          <span>Jobs analyzed so far</span>
        </div>

      </div>

      <section className="dashboard-panel skills-panel">

        <div className="panel-heading">
          <div>
            <span className="panel-eyebrow">YOUR PROFILE</span>
            <h2>My Professional Skills</h2>
            <p>
              Add your skills separated by commas to get better job matches.
            </p>
          </div>

          <div className="panel-icon">⚡</div>
        </div>

        <input
          className="dashboard-input"
          type="text"
          placeholder="React, JavaScript, Node.js, MongoDB..."
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <span className="input-hint">
          Example: React, JavaScript, Node.js, MongoDB
        </span>

      </section>

      <section className="jobs-section">

        <div className="jobs-heading">
          <div>
            <span className="panel-eyebrow">CAREER OPPORTUNITIES</span>
            <h2>Explore Opportunities</h2>
            <p>Find jobs that fit your professional skills.</p>
          </div>

          <span className="jobs-count">
            {filteredJobs.length} Jobs
          </span>
        </div>

        <input
          className="dashboard-input job-search"
          type="text"
          placeholder="⌕ Search job title, company or skills..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <div className="dashboard-empty">
            Loading opportunities...
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="dashboard-empty">
            <h3>No jobs found</h3>
            <p>Try another search or check back later.</p>
          </div>
        ) : (

          <div className="jobs-grid">

            {filteredJobs.map((job) => {
              const result = matchResults[job._id];
              const score = result?.matchScore || 0;

              return (
                <article className="premium-job-card" key={job._id}>

                  <div className="job-card-top">
                    <div className="company-avatar">
                      {job.company?.charAt(0)?.toUpperCase() || "J"}
                    </div>

                    <span className="salary-label">
                      {job.salary || "Salary not specified"}
                    </span>
                  </div>

                  <h3>{job.title}</h3>

                  <p className="job-company">
                    🏢 {job.company}
                  </p>

                  <p className="job-location">
                    📍 {job.location}
                  </p>

                  <p className="job-description">
                    {job.description}
                  </p>

                  <div className="required-skills">
                    <strong>REQUIRED SKILLS</strong>

                    <div className="skill-tags">
                      {(job.skills || []).map((skill, index) => (
                        <span key={index}>{skill}</span>
                      ))}
                    </div>
                  </div>

                  <button
                    className="match-button"
                    disabled={matchingJob === job._id}
                    onClick={() => handleMatch(job._id)}
                  >
                    {matchingJob === job._id
                      ? "Analyzing..."
                      : "✦ Match My Skills"}
                  </button>

                  {result && (
                    <div className="match-report">

                      <div className="match-report-heading">
                        <h4>✨ Your Job Match Report</h4>
                        <span>Skill compatibility analysis</span>
                      </div>

                      <div className="match-score-row">

                        <div
                          className="match-circle"
                          style={{
                            background: `conic-gradient(#6956d8 ${score}%, #e9e7f3 ${score}% 100%)`
                          }}
                        >
                          <div className="match-circle-inner">
                            {score}%
                          </div>
                        </div>

                        <div>
                          <strong>Skill Compatibility</strong>
                          <p>Based on matching and missing skills.</p>
                        </div>

                      </div>

                      <div className="match-skills-list">

                        <div>
                          <strong className="matched-title">
                            ✓ Matched Skills
                          </strong>

                          <p>
                            {(result.matchedSkills || []).join(", ") || "None"}
                          </p>
                        </div>

                        <div>
                          <strong className="missing-title">
                            + Skills to Improve
                          </strong>

                          <p>
                            {(result.missingSkills || []).join(", ") || "None"}
                          </p>
                        </div>

                      </div>
                    </div>
                  )}

                </article>
              );
            })}

          </div>
        )}

      </section>
    </div>
  );
}

export default Dashboard;