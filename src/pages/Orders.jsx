import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    if (!userInfo) return;

    fetch("http://localhost:5000/api/orders/myorders", {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white pt-28 px-6 pb-10">
      
      {/* HEADER */}
      <motion.h1
        className="text-3xl font-bold text-center mb-10 text-blue-600 dark:text-blue-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📦 My Orders
      </motion.h1>

      {/* EMPTY */}
      {orders.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400">
          No orders found
        </p>
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">

          {orders.map((order) => (
            <motion.div
              key={order._id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-md"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* TOP */}
              <div className="flex flex-col md:flex-row justify-between gap-3 mb-4">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Order ID
                  </p>
                  <p className="font-semibold">{order._id}</p>

                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.isPaid
                        ? "bg-green-100 text-green-700 dark:bg-green-600 dark:text-white"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-600 dark:text-white"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Pending"}
                  </span>

                  <a
                    href={`http://localhost:5000/api/orders/${order._id}/invoice`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
                  >
                    Invoice
                  </a>
                </div>
              </div>

              {/* ITEMS */}
              <div className="space-y-2">
                {order.orderItems.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between text-sm border-b border-gray-200 dark:border-gray-700 pb-1"
                  >
                    <span>
                      {item.name} × {item.qty}
                    </span>
                    <span className="font-medium">
                      ₹{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              {/* TOTAL */}
              <div className="flex justify-between mt-4 font-semibold text-lg">
                <span>Total</span>
                <span className="text-green-600 dark:text-green-400">
                  ₹{order.totalPrice}
                </span>
              </div>
            </motion.div>
          ))}

        </div>
      )}
    </div>
  );
}