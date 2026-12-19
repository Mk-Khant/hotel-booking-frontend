import { useState } from "react";
import type { FormEvent } from "react";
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

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl rounded-xl p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Welcome Cloudy Hotel</h2>
        <form className="space-y-5" onSubmit={loginHandler}>
          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}
          <div className="form-control">
            <label htmlFor="username" className="label pb-1">
              <span className="label-text font-medium text-base pb-1">Username</span>
            </label>
            <input
              type="text"
              id="username"
              value={username}
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered input-lg w-full rounded-md focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition"
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="password" className="label pb-1">
              <span className="label-text font-medium text-base pb-1">Password</span>
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered input-lg w-full rounded-md focus:ring-2 focus:ring-[#3b82f6] focus:border-[#3b82f6] transition"
              required
            />
          </div>
          <div className="form-control mt-8">
            <button
              type="submit"
              className="btn btn-lg w-full rounded-md bg-[#3b82f6] text-white hover:bg-[#2563eb] shadow-md transition"
            >
              Sign In
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
