import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TwoFactorSetup() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userInfo"));

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const verify = async () => {
    const res = await fetch(
      "http://localhost:5000/api/users/login/2fa",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, token: otp }),
      }
    );

    if (!res.ok) {
      setError("Invalid code");
      return;
    }

    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 p-6 rounded">
        <h2 className="text-xl mb-4">🔐 Complete 2FA Setup</h2>
        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter OTP"
          className="border px-4 py-2 w-full"
        />
        {error && <p className="text-red-500 mt-2">{error}</p>}
        <button
          onClick={verify}
          className="mt-4 w-full bg-blue-600 text-white py-2"
        >
          Verify
        </button>
      </div>
    </div>
  );
}
