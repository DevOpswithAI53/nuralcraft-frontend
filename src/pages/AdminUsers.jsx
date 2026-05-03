import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout.jsx";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5000/api/users", {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });

    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const unlockUser = async (id) => {
    await fetch(`http://localhost:5000/api/users/admin/unlock-2fa/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${userInfo.token}` },
    });
    fetchUsers();
  };

  return (
    <AdminLayout>

      <h1 className="text-2xl font-bold mb-6">👤 Users</h1>

      <div className="card bg-white dark:bg-gray-900">

        {users.map((u) => {
          const locked =
            u.twoFALockedUntil &&
            new Date(u.twoFALockedUntil) > new Date();

          return (
            <div
              key={u._id}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <p className="font-semibold">{u.name}</p>
                <p className="text-sm text-gray-500">{u.email}</p>
              </div>

              <div className="flex items-center gap-3">

                {locked ? (
                  <span className="text-red-500">🔒 Locked</span>
                ) : (
                  <span className="text-green-500">Active</span>
                )}

                {locked && (
                  <button
                    onClick={() => unlockUser(u._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Unlock
                  </button>
                )}
              </div>
            </div>
          );
        })}

      </div>

    </AdminLayout>
  );
}