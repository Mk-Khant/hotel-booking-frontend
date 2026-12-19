import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { login, saveLogin } from "../service/AuthService";
import { useNavigate } from "react-router";

export default function LoginComponent() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigator = useNavigate();

  const loginHandler = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    login(username, password)
      .then((res) => {
        // res.data = { token, tokenType, username, roles }
        saveLogin(res.data);
        navigator("/");
        window.location.reload();
      })
      .catch((err) => {
        console.error("Login failed:", err);
        setError(err.response?.data?.message ?? "Login failed. Please try again.");
      });
  };

  const labelClass = "mb-2 block text-sm font-medium text-base-content/70";
  const inputClass =
    "input input-bordered w-full bg-base-100 border-white/15 focus:border-primary focus:outline-primary";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-base-200 p-8 shadow-2xl">
        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-primary">Welcome back</p>
        <h2 className="mb-8 mt-3 text-center font-display text-4xl font-semibold">Sign in</h2>
        <form className="space-y-5" onSubmit={loginHandler}>
          {error && (
            <div role="alert" className="alert alert-error text-error-content">
              <span>{error}</span>
            </div>
          )}
          <div>
            <label htmlFor="username" className={labelClass}>
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg mt-2 w-full rounded-full">
            Sign In
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-base-content/60">
          New here?{" "}
          <Link to="/register" className="text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
