import { useEffect, useState } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem("userInfo"));

        const res = await fetch("http://localhost:5000/api/orders", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${userInfo.token}`, // ✅ FIX
          },
        });

        const data = await res.json();
        setOrders(data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📦 Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found</p>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div
              key={order._id}
              className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow"
            >
              <p><strong>User:</strong> {order.user?.name}</p>
              <p><strong>Total:</strong> ₹{order.totalPrice}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span className={order.isPaid ? "text-green-500" : "text-red-500"}>
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
              <p className="text-sm text-gray-400">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}