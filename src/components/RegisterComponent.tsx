import { useState } from "react";
import type { RegisterDto } from "../model/register.dto";
import { register } from "../service/AuthService";
import { useNavigate } from "react-router";

export default function RegisterComponent() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigator = useNavigate();

  const registerHandler = (e) => {
    e.preventDefault();
    console.log("Registering user:", {
      username,
      password,
      email,
      phoneNumber,
    });
    const registerDto: RegisterDto = {
      username,
      password,
      email,
      phoneNumber,
    };
   register(registerDto)
      .then(res => {
        console.log("Registration successful:", res.data);
        navigator("/login");
      })
      .catch(err => {
        console.error("Registration failed:", err.response.data.message);
        setErrorMsg(err.response.data.message);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <div className="card w-full max-w-md bg-gradient-to-br from-base-100 to-gray-50 shadow-md rounded-2xl p-6 border border-gray-100">
        <h2 className="text-2xl font-semibold text-center mb-6 text-base-content">Create Account</h2>
        <div className="flex">
            {errorMsg && (
                <div className="alert alert-error w-full text-white shadow-lg mb-4">
                <div>
                    <span>{errorMsg}</span>
                </div>
                </div>
            )}
        </div>
        <form className="space-y-4" onSubmit={registerHandler}>
          <div className="form-control">
            <label htmlFor="username" className="label pb-1">
              <span className="label-text font-medium text-sm text-gray-600">Username</span>
            </label>
            <input
              type="text"
              id="username"
              value={username}
              placeholder="Enter your username"
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered w-full rounded-md border-gray-300 focus:ring-1 focus:ring-[#3b82f6] focus:border-[#3b82f6] hover:border-gray-400 transition-all duration-300"
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="password" className="label pb-1">
              <span className="label-text font-medium text-sm text-gray-600">Password</span>
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full rounded-md border-gray-300 focus:ring-1 focus:ring-[#3b82f6] focus:border-[#3b82f6] hover:border-gray-400 transition-all duration-300"
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="email" className="label pb-1">
              <span className="label-text font-medium text-sm text-gray-600">Email</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full rounded-md border-gray-300 focus:ring-1 focus:ring-[#3b82f6] focus:border-[#3b82f6] hover:border-gray-400 transition-all duration-300"
              required
            />
          </div>
          <div className="form-control">
            <label htmlFor="phoneNumber" className="label pb-1">
              <span className="label-text font-medium text-sm text-gray-600">Phone Number</span>
            </label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              placeholder="Enter your phone number"
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="input input-bordered w-full rounded-md border-gray-300 focus:ring-1 focus:ring-[#3b82f6] focus:border-[#3b82f6] hover:border-gray-400 transition-all duration-300"
              required
            />
          </div>
          <div className="form-control mt-6">
            <button
              type="submit"
              className="btn btn-lg w-full rounded-md bg-[#3b82f6] text-white hover:bg-[#2563eb] shadow-md transition"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}