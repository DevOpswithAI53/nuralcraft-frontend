import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");

  const [qrCode, setQrCode] = useState(null);
  const [otp, setOtp] = useState("");

  /* ================= LOAD ================= */

  useEffect(() => {
    const info = JSON.parse(localStorage.getItem("userInfo"));
    if (!info) return navigate("/login");

    fetch("http://localhost:5000/api/users/profile", {
      headers: { Authorization: `Bearer ${info.token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setUser({ ...data, token: info.token });
        setForm(data);

        if (!data.twoFactorEnabled && data.twoFactorTempSecret) {
          fetch2FA(info.token);
        }

        setLoading(false);
      });
  }, []);

  /* ================= UPDATE ================= */

  const saveProfile = async () => {
    const res = await fetch("http://localhost:5000/api/users/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(form),
    });

    if (res.ok) setMessage("✅ Profile updated");
    else setMessage("❌ Update failed");
  };

  /* ================= 2FA ================= */

  const fetch2FA = async (token) => {
    const res = await fetch("http://localhost:5000/api/users/2fa/setup", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.ok) {
      const data = await res.json();
      setQrCode(data.qrCode);
    }
  };

  const verify2FA = async () => {
    const res = await fetch("http://localhost:5000/api/users/2fa/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ token: otp }),
    });

    if (res.ok) {
      setQrCode(null);
      setMessage("✅ 2FA enabled");
    } else {
      setMessage("❌ Invalid OTP");
    }
  };

  if (loading) {
    return <div className="pt-28 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen pt-28 px-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT PANEL */}
        <div className="card bg-white dark:bg-gray-900 text-center">

          <div className="text-5xl mb-3">👤</div>
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-gray-500 text-sm">{user.email}</p>

          <div className="mt-4 text-sm">
            {user.twoFactorEnabled ? (
              <span className="text-green-600">2FA Enabled</span>
            ) : (
              <span className="text-yellow-500">2FA Disabled</span>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="md:col-span-2 space-y-6">

          {/* PROFILE FORM */}
          <div className="card bg-white dark:bg-gray-900">
            <h2 className="text-lg font-semibold mb-4">
              Personal Information
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Input label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              <Input label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
              <Input label="Country" value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
            </div>

            <button onClick={saveProfile} className="btn-primary mt-4">
              Save Changes
            </button>

            {message && (
              <p className="mt-3 text-sm text-gray-500">{message}</p>
            )}
          </div>

          {/* 2FA */}
          <div className="card bg-white dark:bg-gray-900">
            <h2 className="text-lg font-semibold mb-4">
              Security (2FA)
            </h2>

            {qrCode ? (
              <div>
                <img src={qrCode} className="w-40 mb-3" />
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="input"
                  placeholder="Enter OTP"
                />
                <button onClick={verify2FA} className="btn-primary mt-3">
                  Verify
                </button>
              </div>
            ) : (
              <p className="text-gray-500">
                2FA controlled by admin
              </p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* ================= INPUT ================= */

function Input({ label, value, onChange }) {
  return (
    <div>
      <label className="text-sm text-gray-500">{label}</label>
      <input
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        className="input"
      />
    </div>
  );
}