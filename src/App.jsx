import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

/* PUBLIC PAGES */
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import Cart from "./components/Cart.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import TwoFactorSetup from "./pages/TwoFactorSetup.jsx";
import Orders from "./pages/Orders.jsx";

/* ADMIN */
import AdminLayout from "./components/AdminLayout.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import AdminUsers from "./pages/AdminUsers.jsx";
import AdminProducts from "./pages/AdminProducts.jsx";
import AdminOrders from "./pages/AdminOrders.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />

      <main className="pt-20">
        <Routes>

          {/* ================= PUBLIC ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/setup-2fa" element={<TwoFactorSetup />} />

          {/* ================= ADMIN (FIXED) ================= */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminPanel />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
          </Route>

        </Routes>
      </main>
    </Router>
  );
}