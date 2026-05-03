import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="min-h-screen pt-28 px-6">

      {/* HERO */}
      <section className="text-center max-w-4xl mx-auto mb-16">
        <motion.h1
          className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Build Your Dream PC ⚙️
        </motion.h1>

        <p className="text-gray-500 dark:text-gray-400 mb-8">
          High-performance builds. Premium components. No compromises.
        </p>

        <button
          onClick={() => navigate("/shop")}
          className="btn-primary"
        >
          Explore Products →
        </button>
      </section>

      {/* PRODUCTS */}
      <section className="max-w-7xl mx-auto">
        <h2 className="text-xl font-semibold mb-6">Featured Products</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.slice(0, 8).map((p) => (
            <div key={p._id} className="card bg-white dark:bg-gray-900">

              <img
                src={p.image}
                alt={p.name}
                className="h-40 w-full object-contain mb-4"
              />

              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-500">{p.category}</p>

              <p className="mt-2 font-bold text-blue-600">
                ₹{p.price}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}