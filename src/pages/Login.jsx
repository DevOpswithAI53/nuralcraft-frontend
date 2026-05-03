import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();

  const [step, setStep] = useState("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [tempUserId, setTempUserId] = useState(null);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ================= LOGIN ================= */

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 423) {
          setError("🔒 Account locked for 10 minutes");
        } else {
          setError(data.message || "Login failed");
        }
        return;
      }

      // 2FA required
      if (data.requires2FA) {
        setTempUserId(data._id);
        setStep("otp");
        return;
      }

      // 2FA setup
      if (data.requires2FASetup) {
        localStorage.setItem("userInfo", JSON.stringify(data));
        navigate("/profile");
        return;
      }

      // normal login
      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate(data.isAdmin ? "/admin" : "/");

    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ================= OTP ================= */

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/users/login/2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: tempUserId,
          token: otp,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 423) {
          setError("🔒 Account locked for 10 minutes");
        } else {
          setError(data.message || "Invalid code");
        }
        return;
      }

      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate(data.isAdmin ? "/admin" : "/");

    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FORGOT ================= */

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(
        "http://localhost:5000/api/users/forgot-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed");
        return;
      }

      setMessage("Reset link sent (check console)");
    } catch {
      setError("Error occurred");
    } finally {
      setLoading(false);
    }
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100 dark:bg-[#0b0f1a]">

      <motion.div
        className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-800"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >

        <h1 className="text-3xl font-extrabold text-center mb-6 text-blue-600">
          {step === "login" && "Welcome Back 👋"}
          {step === "otp" && "Verify 2FA 🔐"}
          {step === "forgot" && "Reset Password 🔑"}
        </h1>

        {/* LOGIN */}
        {step === "login" && (
          <form onSubmit={handleLogin} className="space-y-5">

            <input
              type="email"
              placeholder="username@nuralcraft.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-sm"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button className="btn-primary w-full">
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-sm text-center">
              <button
                type="button"
                onClick={() => setStep("forgot")}
                className="text-blue-600 hover:underline"
              >
                Forgot password?
              </button>
            </p>

            {/* ✅ SIGNUP LINK */}
            <p className="text-sm text-center text-gray-600 dark:text-gray-400">
              Don’t have an account?{" "}
              <span
                onClick={() => navigate("/signup")}
                className="text-blue-600 hover:underline cursor-pointer font-medium"
              >
                Sign up
              </span>
            </p>
          </form>
        )}

        {/* OTP */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              className="input text-center"
              required
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button className="btn-primary w-full">
              {loading ? "Verifying..." : "Verify"}
            </button>
          </form>
        )}

        {/* FORGOT */}
        {step === "forgot" && (
          <form onSubmit={handleForgotPassword} className="space-y-5">

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              required
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            {message && (
              <p className="text-green-500 text-sm text-center">{message}</p>
            )}

            <button className="btn-primary w-full">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            <button
              type="button"
              onClick={() => setStep("login")}
              className="text-sm underline w-full text-center"
            >
              Back to login
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}