import { useCart } from "../context/CartContext.jsx";
import { motion } from "framer-motion";

export default function Cart() {
  const { cart, removeFromCart, clearCart, increaseQty, decreaseQty } = useCart();

  const total = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center text-center">
        <h1 className="text-3xl font-bold mb-2">Your Cart 🛒</h1>
        <p className="text-gray-500">Your cart is empty</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 px-6">

      <h1 className="text-3xl font-bold mb-8 text-center">
        Your Cart
      </h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT: ITEMS */}
        <div className="md:col-span-2 space-y-4">

          {cart.map((item, index) => (
            <motion.div
              key={item._id}
              className="card bg-white dark:bg-gray-900 flex items-center gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >

              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain"
              />

              {/* INFO */}
              <div className="flex-1">
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="font-bold text-blue-600 mt-1">
                  ₹{item.price}
                </p>
              </div>

              {/* QTY */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item._id)}
                  className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                >
                  −
                </button>

                <span className="font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQty(item._id)}
                  className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                >
                  +
                </button>
              </div>

              {/* REMOVE */}
              <button
                onClick={() => removeFromCart(item._id)}
                className="text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </div>

        {/* RIGHT: SUMMARY */}
        <div className="card bg-white dark:bg-gray-900 h-fit sticky top-28">

          <h2 className="text-xl font-semibold mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between mb-2">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Total</span>
            <span className="font-bold text-green-600">
              ₹{total.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => alert("Proceed to checkout")}
            className="btn-primary w-full"
          >
            Checkout
          </button>

          <button
            onClick={clearCart}
            className="btn-secondary w-full mt-3"
          >
            Clear Cart
          </button>
        </div>

      </div>
    </div>
  );
}