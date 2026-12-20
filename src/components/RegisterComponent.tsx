import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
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

  const registerHandler = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!passwordOk) {
      setErrorMsg("Password does not meet all the rules below.");
      return;
    }
    // Password ကို console ထဲ မထုတ်တော့ဘူး / the password is no longer logged to the console
    const registerDto: RegisterDto = {
      username,
      password,
      email,
      phoneNumber,
    };
    register(registerDto)
      .then((res) => {
        console.log("Registration successful:", res.data);
        navigator("/login");
      })
      .catch((err) => {
        console.error("Registration failed:", err);
        setErrorMsg(err.response?.data?.message ?? "Registration failed. Please try again.");
      });
  };

  // Password rules (backend checks the same rules / backend မှာလည်း တူညီစွာ စစ်သည်)
  const rules = [
    { ok: password.length >= 8, text: "At least 8 characters" },
    { ok: /[A-Z]/.test(password), text: "One uppercase letter (A-Z)" },
    { ok: /[a-z]/.test(password), text: "One lowercase letter (a-z)" },
    { ok: /\d/.test(password), text: "One number (0-9)" },
    { ok: /[^A-Za-z0-9]/.test(password), text: "One special character (! @ # $ & ...)" },
  ];
  const passwordOk = rules.every((r) => r.ok);

  const labelClass = "mb-2 block text-sm font-medium text-base-content/70";
  const inputClass =
    "input input-bordered w-full bg-base-100 border-white/15 focus:border-primary focus:outline-primary";

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-base-200 p-8 shadow-2xl">
        <p className="text-center text-xs font-medium uppercase tracking-[0.3em] text-primary">Join us</p>
        <h2 className="mb-8 mt-3 text-center font-display text-4xl font-semibold">Create account</h2>
        <form className="space-y-4" onSubmit={registerHandler}>
          {errorMsg && (
            <div role="alert" className="alert alert-error text-error-content">
              <span>{errorMsg}</span>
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
            <ul className="mt-2 space-y-1 text-xs">
              {rules.map((r) => (
                <li key={r.text} className={r.ok ? "text-success" : "text-base-content/50"}>
                  {r.ok ? "✓" : "○"} {r.text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="phoneNumber" className={labelClass}>
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              value={phoneNumber}
              placeholder="Enter your phone number"
              onChange={(e) => setPhoneNumber(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary btn-lg mt-4 w-full rounded-full">
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-base-content/60">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
