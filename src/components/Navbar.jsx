import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  /* 🔥 FIX: SYNC USER ALWAYS */
  useEffect(() => {
    const syncUser = () => {
      const userInfo = localStorage.getItem("userInfo");
      setUser(userInfo ? JSON.parse(userInfo) : null);
    };

    syncUser();

    window.addEventListener("storage", syncUser);

    return () => window.removeEventListener("storage", syncUser);
  }, []);

  /* 🔥 ALSO RUN ON ROUTE CHANGE */
  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    setUser(userInfo ? JSON.parse(userInfo) : null);
  }, [location.pathname]);

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/login");
  };

  const cartCount = cart.reduce(
    (acc, item) => acc + (item.quantity || 1),
    0
  );

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/70 dark:bg-black/40 border-b border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          NuralCraft
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-8">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>

          {/* 🔥 USER FIX */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen((p) => !p)}
                className="px-4 py-1.5 rounded-full bg-gray-200 dark:bg-gray-700 font-semibold"
              >
                {user.name} ⌄
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-3 w-52 rounded-xl bg-white dark:bg-gray-900 shadow-xl border"
                  >
                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      👤 Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                    >
                      📦 My Orders
                    </Link>

                    {user.isAdmin && (
                      <Link
                        to="/admin"
                        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                      >
                        ⚙️ Admin
                      </Link>
                    )}

                    <button
                      onClick={logoutHandler}
                      className="w-full text-left px-4 py-2 bg-red-600 text-white"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1.5 rounded-full bg-blue-600 text-white"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}