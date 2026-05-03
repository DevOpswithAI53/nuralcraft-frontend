export default function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 w-64 flex flex-col justify-between mx-auto">
      <div className="p-4 flex flex-col items-center">
        <img
          src={product.image}
          alt={product.name}
          className="h-40 w-40 object-contain mb-4"
        />
        <h3 className="text-lg font-semibold text-gray-800 text-center">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{product.category}</p>
        <p className="text-green-600 text-lg font-bold mt-2">
          ₹{product.price.toLocaleString()}
        </p>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white py-2 w-full rounded-b-lg hover:bg-blue-700 transition duration-150"
      >
        Add to Cart
      </button>
    </div>
  );
}
