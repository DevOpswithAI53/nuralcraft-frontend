import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminPanel() {
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  useEffect(() => {
    fetch("http://localhost:5000/api/orders", {
      headers: { Authorization: `Bearer ${userInfo.token}` },
    })
      .then((res) => res.json())
      .then(setOrders);

    fetch("http://localhost:5000/api/users", {
      headers: { Authorization: `Bearer ${userInfo.token}` },
    })
      .then((res) => res.json())
      .then(setUsers);
  }, []);

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  const chartData = orders.map((o) => ({
    date: new Date(o.createdAt).toLocaleDateString(),
    amount: o.totalPrice,
  }));

  return (
    <AdminLayout>

      <h1 className="text-3xl font-bold mb-8">📊 Dashboard</h1>

      {/* METRICS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="card bg-white dark:bg-gray-900 text-center">
          <p>Users</p>
          <h2 className="text-2xl font-bold">{users.length}</h2>
        </div>

        <div className="card bg-white dark:bg-gray-900 text-center">
          <p>Orders</p>
          <h2 className="text-2xl font-bold">{orders.length}</h2>
        </div>

        <div className="card bg-white dark:bg-gray-900 text-center">
          <p>Revenue</p>
          <h2 className="text-2xl font-bold text-green-600">
            ₹{totalRevenue}
          </h2>
        </div>
      </div>

      {/* CHART */}
      <div className="card bg-white dark:bg-gray-900">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="amount" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </AdminLayout>
  );
}