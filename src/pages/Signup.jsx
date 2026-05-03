import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ================= PASSWORD STRENGTH ================= */

  const getStrength = () => {
    if (form.password.length < 6) return { label: "Weak", color: "bg-red-500" };
    if (form.password.length < 10) return { label: "Medium", color: "bg-yellow-500" };
    return { label: "Strong", color: "bg-green-500" };
  };

  const strength = getStrength();

  /* ================= SUBMIT ================= */

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      setSuccess(true);

      setTimeout(() => {
        localStorage.setItem("userInfo", JSON.stringify(data));
        navigate("/");
      }, 1200);

    } catch {
      setError("Something went wrong");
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
          Create Account 🚀
        </h1>

        {success ? (
          <motion.div
            className="text-center text-green-500 text-lg font-semibold"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            ✅ Account Created!
          </motion.div>
        ) : (
          <form onSubmit={handleSignup} className="space-y-5">

            {/* NAME */}
            <FloatingInput
              label="Full Name"
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
            />

            {/* EMAIL */}
            <FloatingInput
              label="Email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
            />

            {/* PASSWORD */}
            <div>
              <FloatingInput
                label="Password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={(v) => setForm({ ...form, password: v })}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-xs mt-1"
              >
                {showPassword ? "Hide" : "Show"} Password
              </button>

              {/* Strength */}
              {form.password && (
                <div className="mt-2">
                  <div className="h-2 bg-gray-200 rounded overflow-hidden">
                    <div
                      className={`h-full ${strength.color}`}
                      style={{
                        width:
                          form.password.length < 6
                            ? "33%"
                            : form.password.length < 10
                            ? "66%"
                            : "100%",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* CONFIRM */}
            <FloatingInput
              label="Confirm Password"
              type="password"
              value={form.confirm}
              onChange={(v) => setForm({ ...form, confirm: v })}
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button className="btn-primary w-full">
              Create Account
            </button>

            <p className="text-sm text-center">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-blue-600 cursor-pointer"
              >
                Login
              </span>
            </p>

          </form>
        )}
      </motion.div>
    </div>
  );
}

/* ================= FLOATING INPUT ================= */

function FloatingInput({ label, value, onChange, type = "text" }) {
  return (
    <div className="input-wrapper">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input"
        required
      />
      <label className="input-label">{label}</label>
    </div>
  );
}