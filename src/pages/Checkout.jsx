import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext.jsx";
import { toast } from "react-toastify";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  // 🧾 Total
  const total = cart.reduce(
    (acc, item) => acc + Number(item.price) * (item.quantity || 1),
    0
  );

  // 🔐 Fetch profile to auto-fill
  useEffect(() => {
    if (!userInfo) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/profile", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message);

        setFormData({
          name: data.name || "",
          address: data.address || "",
          city: data.city || "",
          postalCode: data.postalCode || "",
          country: data.country || "",
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [userInfo]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 📦 Place order
  const placeOrder = async () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo?.token}`,
        },
        body: JSON.stringify({
          user: userInfo?._id,
          orderItems: cart,
          shippingAddress: formData,
          paymentMethod,
          totalPrice: total,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        clearCart();
        toast.success("✅ Payment successful & order placed!");
        setTimeout(() => navigate("/orders"), 1500);
      } else {
        toast.error(data.message || "Failed to place order");
      }
    } catch (err) {
      console.error(err);
      toast.error("Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-gray-400">
        Loading checkout...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 px-4 pb-10 flex justify-center">
      <div className="w-full max-w-5xl">
        <motion.h1
          className="text-3xl font-extrabold mb-10 text-center bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Checkout 🧾
        </motion.h1>

        <AnimatePresence mode="wait">
          {/* STEP 1 – SHIPPING */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700"
            >
              <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>

              {["name", "address", "city", "postalCode", "country"].map(
                (field) => (
                  <input
                    key={field}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={field}
                    required
                    className="w-full mb-3 p-3 bg-gray-900 border border-gray-700 rounded"
                  />
                )
              )}

              <div className="flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded"
                >
                  Continue →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2 – REVIEW */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700"
            >
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between items-center bg-gray-900 p-3 rounded"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-400">
                        Qty: {item.quantity} × ₹{item.price}
                      </p>
                    </div>
                    <p className="text-green-400 font-semibold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-right mt-4 text-lg font-bold text-green-400">
                Total: ₹{total.toLocaleString()}
              </p>

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setStep(1)}
                  className="bg-gray-700 px-5 py-2 rounded"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded"
                >
                  Proceed to Payment →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3 – PAYMENT */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700"
            >
              <h2 className="text-xl font-semibold mb-4">
                Payment Method (Mock)
              </h2>

              {["UPI", "Card", "Cash on Delivery"].map((method) => (
                <label
                  key={method}
                  className="flex items-center gap-3 mb-3 cursor-pointer"
                >
                  <input
                    type="radio"
                    checked={paymentMethod === method}
                    onChange={() => setPaymentMethod(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}

              <div className="flex justify-between mt-6">
                <button
                  onClick={() => setStep(2)}
                  className="bg-gray-700 px-5 py-2 rounded"
                >
                  ← Back
                </button>
                <button
                  onClick={placeOrder}
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded"
                >
                  {loading ? "Processing..." : "Confirm & Pay"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
