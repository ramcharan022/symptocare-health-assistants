import React, { useState } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../context/globalContext";

function Signup({ onSwitchToLogin }) {
  const { signup } = useGlobalContext();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      await signup(fullName, email, password);
      // on successful signup, the auth listener will log the user in
    } catch (err) {
      setError(err.message || "Failed to sign up. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthWrapper>
      <AuthCard>
        <h2>Create an account</h2>
        <p className="subtitle">Join SymptoCare to manage your health</p>
        <form onSubmit={handleSubmit}>
          <label>
            Full Name
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              placeholder="Your full name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Create a password"
            />
          </label>
          <label>
            Confirm Password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Repeat your password"
            />
          </label>
          {error && <p className="error">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "Creating account..." : "Sign up"}
          </button>
        </form>
        <p className="switch">
          Already have an account?{" "}
          <button type="button" className="link" onClick={onSwitchToLogin}>
            Log in
          </button>
        </p>
      </AuthCard>
    </AuthWrapper>
  );
}

const AuthWrapper = styled.div`
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AuthCard = styled.div`
  width: 100%;
  max-width: 440px;
  padding: 2.5rem 2.75rem;
  background: rgba(252, 246, 249, 0.9);
  border: 3px solid #ffffff;
  backdrop-filter: blur(4.5px);
  border-radius: 32px;
  box-shadow: 0px 1px 17px rgba(0, 0, 0, 0.06);
  color: #222260;

  h2 {
    font-size: 28px;
    font-weight: 700;
    color: darkviolet;
    margin-bottom: 0.25rem;
    text-align: center;
  }

  .subtitle {
    text-align: center;
    font-size: 14px;
    color: rgba(34, 34, 96, 0.7);
    margin-bottom: 1.75rem;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    font-size: 14px;
    color: rgba(34, 34, 96, 0.9);
    gap: 0.35rem;
  }

  input {
    padding: 0.65rem 0.85rem;
    border-radius: 12px;
    border: 1px solid rgba(34, 34, 96, 0.12);
    background: #ffffff;
    font-size: 14px;
    outline: none;
    transition: border 0.2s ease, box-shadow 0.2s ease;
  }

  input:focus {
    border-color: #a855f7;
    box-shadow: 0 0 0 2px rgba(168, 85, 247, 0.25);
  }

  .error {
    font-size: 13px;
    color: #b91c1c;
    background: rgba(248, 113, 113, 0.1);
    border-radius: 10px;
    padding: 0.5rem 0.75rem;
  }

  button[type="submit"] {
    margin-top: 0.5rem;
    padding: 0.75rem 1rem;
    border-radius: 999px;
    border: none;
    cursor: pointer;
    font-weight: 600;
    font-size: 15px;
    color: #ffffff;
    background: linear-gradient(135deg, #7c3aed, #ec4899);
    box-shadow: 0px 10px 25px rgba(124, 58, 237, 0.35);
    transition: transform 0.1s ease, box-shadow 0.1s ease, opacity 0.2s ease;
  }

  button[type="submit"]:hover {
    transform: translateY(-1px);
    box-shadow: 0px 12px 28px rgba(124, 58, 237, 0.45);
  }

  button[type="submit"]:disabled {
    opacity: 0.7;
    cursor: default;
    box-shadow: none;
  }

  .switch {
    margin-top: 1.75rem;
    text-align: center;
    font-size: 14px;
    color: rgba(34, 34, 96, 0.8);
  }

  .link {
    background: none;
    border: none;
    padding: 0;
    margin-left: 0.25rem;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    color: #ec4899;
    text-decoration: underline;
  }
`;

export default Signup;

