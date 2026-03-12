import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`"${product.title.slice(0, 20)}..." added to cart`, {
      style: {
        borderRadius: "10px",
        background: "#1e293b",
        color: "#f8fafc",
        fontSize: "13px",
      },
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 bg-gray-50 flex items-center justify-center p-4 border-b border-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex-1">
          <p className="text-[11px] font-medium text-blue-500 uppercase tracking-wide mb-1 capitalize">
            {product.category}
          </p>
          <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition-all duration-150 shadow-sm"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;