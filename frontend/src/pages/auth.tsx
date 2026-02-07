import { useState } from "react";
import api from "../services/api";
import "../styles/auth.css";

const Auth = () => {
  const [mode, setMode] = useState<"login" | "register">("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    try {
      if (mode === "login") {
        const res = await api.post("/auth/login", { email, password });
        localStorage.setItem("token", res.data.accessToken);
        alert("Login successful");
      } else {
        await api.post("/auth/register", { name, email, password });
        alert("Registered successfully");
        setMode("login");
      }
    } catch (err: any) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            className={mode === "login" ? "active" : ""}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={mode === "register" ? "active" : ""}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <h2>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>

        {mode === "register" && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="submit-btn" onClick={handleSubmit}>
          {mode === "login" ? "Login" : "Register"}
        </button>
      </div>
    </div>
  );
};

export default Auth;
