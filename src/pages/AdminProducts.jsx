import { useEffect, useState } from "react";
import AdminLayout from "../components/AdminLayout.jsx";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:5000/api/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    await fetch(`http://localhost:5000/api/products/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });

    fetchProducts();
  };

  return (
    <AdminLayout>

      <h1 className="text-2xl font-bold mb-6">🛒 Products</h1>

      <div className="card bg-white dark:bg-gray-900">

        {products.map((p) => (
          <div
            key={p._id}
            className="flex justify-between items-center border-b py-3"
          >
            <span>{p.name}</span>

            <button
              onClick={() => deleteProduct(p._id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}

      </div>

    </AdminLayout>
  );
}