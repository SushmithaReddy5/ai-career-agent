import React, { useState } from "react";
import { UserProfile } from "../types";

interface AuthProps {
  onLogin: (user: UserProfile) => void;
}

const AuthPage: React.FC<AuthProps> = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student Developer");

  const handleSubmit = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    if (isSignup) {
      const saved = JSON.parse(localStorage.getItem("vidyamitra-auth") || "{}");
      const users = saved.users || [];
      const exists = users.find((u: any) => u.email === email);
      if (exists) {
        alert("Email already registered. Please login.");
        setIsSignup(false);
        return;
      }
      users.push({ name, email, password, role });
      localStorage.setItem("vidyamitra-auth", JSON.stringify({ users }));
      onLogin({
        name,
        email,
        role,
        skills: ["React", "HTML", "CSS"],
        resumeScore: 0,
        skillScore: 0,
      });
      return;
    }

    const saved = JSON.parse(localStorage.getItem("vidyamitra-auth") || "{}");
    const users = saved.users || [];
    const found = users.find(
      (u: any) => u.email === email && u.password === password,
    );
    if (!found) {
      alert("No account found or wrong credentials. Please sign up.");
      return;
    }
    onLogin({
      name: found.name,
      email: found.email,
      role: found.role,
      skills: ["React", "Node.js", "Data Structures"],
      resumeScore: 72,
      skillScore: 68,
    });
  };

  return (
    <div className="h-screen bg-gradient-to-br from-indigo-600 to-sky-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-white/30 backdrop-blur-md">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-extrabold text-slate-800">
            VidyaMitra Login
          </h1>
          <p className="text-slate-500 mt-2">
            Access your career dashboard, quizzes, and mock interviews.
          </p>
        </div>
        <div className="flex justify-center gap-2 mb-4">
          <button
            onClick={() => setIsSignup(false)}
            className={`px-4 py-2 rounded-xl ${!isSignup ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            Login
          </button>
          <button
            onClick={() => setIsSignup(true)}
            className={`px-4 py-2 rounded-xl ${isSignup ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600"}`}
          >
            Sign Up
          </button>
        </div>

        <div className="space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
            placeholder="Full name"
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
            placeholder="Email"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
            placeholder="Password"
          />
          <input
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 border border-slate-200 rounded-xl"
            placeholder="Role"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-5 w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          {isSignup ? "Create Account" : "Sign In"}
        </button>
      </div>
    </div>
  );
};

export default AuthPage;
