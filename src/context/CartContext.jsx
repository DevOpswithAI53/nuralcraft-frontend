import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");

  // ✅ Fetch backend cart on login
  useEffect(() => {
    const fetchUserCart = async () => {
      if (!userInfo) return;
      try {
        const res = await fetch(`http://localhost:5000/api/users/${userInfo._id}/cart`, {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        if (res.ok) {
          const serverCart = await res.json();
          setCart(serverCart);
        }
      } catch (err) {
        console.error("Error loading backend cart:", err);
      }
    };
    fetchUserCart();
  }, [userInfo?._id]);

  // ✅ Add to cart
  const addToCart = async (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === product._id);
      if (existing) {
        return prev.map((i) =>
          i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    if (userInfo) {
      try {
        await fetch(`http://localhost:5000/api/users/${userInfo._id}/cart`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userInfo.token}`,
          },
          body: JSON.stringify(product),
        });
      } catch (err) {
        console.error("Backend add error:", err);
      }
    }
  };

  // ✅ Increase / Decrease Qty
  const increaseQty = async (productId) => {
    setCart((prev) =>
      prev.map((i) =>
        i._id === productId ? { ...i, quantity: i.quantity + 1 } : i
      )
    );

    if (userInfo) {
      try {
        const item = cart.find((i) => i._id === productId);
        await addToCart(item);
      } catch (err) {
        console.error("Increase qty error:", err);
      }
    }
  };

  const decreaseQty = async (productId) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i._id === productId
            ? { ...i, quantity: Math.max(1, i.quantity - 1) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  // ✅ Remove product
  const removeFromCart = async (productId) => {
    setCart((prev) => prev.filter((item) => item._id !== productId));

    if (userInfo) {
      try {
        await fetch(`http://localhost:5000/api/users/${userInfo._id}/cart/${productId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
      } catch (err) {
        console.error("Backend remove error:", err);
      }
    }
  };

  // ✅ Clear cart
  const clearCart = async () => {
    setCart([]);
    if (userInfo) {
      try {
        await fetch(`http://localhost:5000/api/users/${userInfo._id}/cart`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
      } catch (err) {
        console.error("Backend clear error:", err);
      }
    }
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, increaseQty, decreaseQty, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
