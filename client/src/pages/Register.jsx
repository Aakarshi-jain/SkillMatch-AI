import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post(
                "http://localhost:5000/api/auth/register",
                { name, email, password }
            );

            alert("Registration Successful! Please Login.");
            navigate("/login");
        } catch (error) {
            alert(
                error.response?.data?.message || "Registration Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-screen">

            <div className="login-visual">
                <div className="visual-brand">
                    <div className="visual-logo">S</div>
                    <span>SkillMatch AI</span>
                </div>

                <div className="visual-content">
                    <span className="visual-tag">
                        START YOUR CAREER JOURNEY
                    </span>

                    <h1>Your Future Starts With One Step.</h1>

                    <p>
                        Create your account and discover smarter
                        career opportunities with AI-powered tools.
                    </p>

                    <div className="visual-features">
                        <div>✦ Analyze Your Resume</div>
                        <div>✦ Find Matching Jobs</div>
                        <div>✦ Discover Your Potential</div>
                    </div>
                </div>

                <div className="visual-bottom">
                    Create your profile. Unlock your potential.
                </div>
            </div>

            <div className="login-form-panel">
                <div className="login-form-box">

                    <div className="login-mobile-brand">
                        SkillMatch <span>AI</span>
                    </div>

                    <span className="form-eyebrow">
                        GET STARTED
                    </span>

                    <h2>Create an account</h2>

                    <p className="form-description">
                        Join SkillMatch AI and take control of your career.
                    </p>

                    <form onSubmit={handleRegister}>

                        <label>Full Name</label>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Create a password (min. 6 characters)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={6}
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Create Account →"}
                        </button>

                    </form>

                    <div className="login-divider">
                        YOUR CAREER JOURNEY STARTS HERE
                    </div>

                    <p className="register-prompt">
                        Already have an account?
                        <Link to="/login"> Login</Link>
                    </p>

                    <div className="login-security">
                        🔒 Your account information stays protected.
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Register;