import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { motion } from "framer-motion";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="min-h-screen pt-28 px-6">

      {/* HEADER */}
      <div className="text-center mb-12">
        <motion.h2
          className="text-4xl font-bold mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Shop Products
        </motion.h2>

        <p className="text-gray-500 dark:text-gray-400">
          Premium PC components & builds
        </p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product, index) => (
          <motion.div
            key={product._id}
            className="group card bg-white dark:bg-gray-900 cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
          >

            {/* IMAGE */}
            <div className="overflow-hidden rounded-lg">
              <img
                src={product.image}
                alt={product.name}
                className="h-44 w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* INFO */}
            <div className="mt-4">
              <h3 className="font-semibold text-lg line-clamp-1">
                {product.name}
              </h3>

              <p className="text-sm text-gray-500">
                {product.category}
              </p>

              <p className="mt-2 font-bold text-blue-600">
                ₹{product.price}
              </p>
            </div>

            {/* ACTION */}
            <button
              onClick={() => addToCart(product)}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg opacity-90 group-hover:opacity-100 transition"
            >
              Add to Cart
            </button>
          </motion.div>
        ))}

      </div>
    </div>
  );
}