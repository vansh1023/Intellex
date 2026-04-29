import { useState } from "react";
import { Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../hook/useAuth";
import { useSelector } from "react-redux";

const InputField = ({ label, type = "text", placeholder, value, onChange }) => {
  const [focused, setFocused] = useState(false);
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-xs font-semibold uppercase"
        style={{ color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}
      >
        {label}
      </label>
      <div
        className="relative flex items-center rounded-2xl transition-all duration-300"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: focused
            ? "1px solid rgba(0,200,150,0.5)"
            : "1px solid rgba(255,255,255,0.07)",
          boxShadow: focused
            ? "0 0 0 3px rgba(0,200,150,0.07), 0 0 20px rgba(0,200,150,0.08)"
            : "none",
        }}
      >
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full bg-transparent py-3.5 pl-4 pr-4 text-sm outline-none"
          style={{
            color: "rgba(255,255,255,0.85)",
            caretColor: "#00C896",
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="pr-4 transition-opacity duration-200 hover:opacity-80"
          >
            {show ? (
              <EyeOff size={15} style={{ color: "rgba(255,255,255,0.3)" }} />
            ) : (
              <Eye size={15} style={{ color: "rgba(255,255,255,0.3)" }} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

const SocialButton = ({ icon, label }) => (
  <button
    className="flex-1 flex items-center justify-center gap-2.5 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
    style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.07)",
      color: "rgba(255,255,255,0.5)",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "rgba(0,200,150,0.07)";
      e.currentTarget.style.borderColor = "rgba(0,200,150,0.2)";
      e.currentTarget.style.color = "rgba(255,255,255,0.85)";
      e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,200,150,0.08)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
      e.currentTarget.style.color = "rgba(255,255,255,0.5)";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default function IntellexLogin() {

  const user = useSelector(state => state.auth.user)
  const loading = useSelector(state => state.auth.loading)

  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [hovering, setHovering] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleLogin(form);
    navigate("/");
  };



  if(!loading && user){
    return <Navigate to='/' />
  }

  

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-4 py-12"
      style={{
        background:
          "linear-gradient(145deg, #070d0b 0%, #0c1512 40%, #111918 100%)",
        fontFamily: "'DM Sans', 'Outfit', sans-serif",
      }}
    >
      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "700px",
          height: "700px",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(0,200,150,0.06) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          width: "250px",
          height: "250px",
          bottom: "15%",
          left: "20%",
          background:
            "radial-gradient(circle, rgba(0,200,150,0.04) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Logo */}
      <div className="flex items-center gap-2 mb-8 z-10">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #00C896, #00E0A4)",
            boxShadow: "0 0 14px rgba(0,200,150,0.4)",
          }}
        >
          <Sparkles size={14} color="#fff" strokeWidth={2} />
        </div>
        <span
          className="text-lg font-bold"
          style={{ color: "#fff", letterSpacing: "-0.03em" }}
        >
          Intellex
        </span>
      </div>

      {/* Card */}
      <div
        className="relative w-full z-10"
        style={{
          maxWidth: "400px",
          background: "rgba(10, 22, 18, 0.78)",
          backdropFilter: "blur(32px)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "24px",
          boxShadow:
            "0 0 0 1px rgba(0,200,150,0.05), 0 32px 64px rgba(0,0,0,0.55), 0 0 80px rgba(0,200,150,0.03)",
          padding: "36px 32px 32px",
        }}
      >
        {/* Shimmer top line */}
        <div
          className="absolute top-0 left-8 right-8 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(0,200,150,0.25), transparent)",
          }}
        />

        {/* Heading */}
        <div className="text-center mb-8">
          <h1
            className="text-2xl font-black mb-2"
            style={{ color: "#fff", letterSpacing: "-0.04em" }}
          >
            Welcome back
          </h1>
          <p
            className="text-sm"
            style={{ color: "rgba(255,255,255,0.3)", letterSpacing: "-0.01em" }}
          >
            Continue your intelligent journey
          </p>
        </div>

        {/* Fields */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-4">
          <InputField
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={update("email")}
          />
          <InputField
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={update("password")}
          />

          {/* Remember + Forgot */}
          {/* <div className="flex items-center justify-between mb-5">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <div
                  className="relative w-4 h-4 rounded-md flex items-center justify-center transition-all duration-200 cursor-pointer"
                  style={{
                    background: remember ? "rgba(0,200,150,0.2)" : "rgba(255,255,255,0.04)",
                    border: remember ? "1px solid rgba(0,200,150,0.6)" : "1px solid rgba(255,255,255,0.12)",
                  }}
                  onClick={() => setRemember(!remember)}
                >
                  {remember && (
                    <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                      <path d="M1 3.5L3.5 6L8 1" stroke="#00C896" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                  Remember me
                </span>
              </label>
              <a
                href="#"
                className="text-xs font-medium transition-all duration-200 hover:underline"
                style={{ color: "#00C896" }}
              >
                Forgot password?
              </a>
            </div> */}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 active:scale-95 mb-5 cursor-pointer"
            style={{
              background: hovering
                ? "linear-gradient(135deg, #00d4a0, #00f0b0)"
                : "linear-gradient(135deg, #00C896, #00E0A4)",
              color: "#071a13",
              fontSize: "15px",
              letterSpacing: "-0.01em",
              boxShadow: hovering
                ? "0 0 32px rgba(0,200,150,0.55), 0 8px 24px rgba(0,0,0,0.3)"
                : "0 0 18px rgba(0,200,150,0.3), 0 4px 16px rgba(0,0,0,0.25)",
              transform: hovering ? "translateY(-1px)" : "none",
            }}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
          >
            Login
            <ArrowRight size={15} strokeWidth={2.5} />
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-5">
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
          <span
            className="text-xs font-semibold"
            style={{ color: "rgba(255,255,255,0.18)", letterSpacing: "0.1em" }}
          >
            OR CONTINUE WITH
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
        </div>

        {/* Social */}
        <div className="flex gap-3 mb-7">
          <SocialButton
            label="Continue With Google"
            icon={
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            }
          />
        </div>

        {/* Footer */}
        <p
          className="text-center text-sm"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold transition-all duration-200 hover:underline"
            style={{ color: "#00C896" }}
          >
            Register
          </Link>
        </p>
      </div>

      <p
        className="mt-6 text-xs z-10"
        style={{ color: "rgba(255,255,255,0.12)" }}
      >
        Protected by Intellex Security · End-to-end encrypted
      </p>
    </div>
  );
}
