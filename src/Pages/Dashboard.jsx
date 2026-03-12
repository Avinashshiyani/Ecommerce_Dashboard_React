import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import DashboardCards from "../Components/DashboardCards";

const Dashboard = () => {
  const { cart } = useContext(CartContext);
  const [totalProducts, setTotalProducts] = useState(0);

  const session = JSON.parse(localStorage.getItem("session"));
  const user = session?.user;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setTotalProducts(data.length))
      .catch(() => { });
  }, []);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* Welcome Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 sm:p-8 text-white relative overflow-hidden shadow-lg">
        <div className="absolute -top-8 -right-8 w-32 sm:w-40 h-32 sm:h-40 bg-white/10 rounded-full" />
        <div className="absolute -bottom-12 -right-4 w-48 sm:w-64 h-48 sm:h-64 bg-white/5 rounded-full" />

        <div className="relative z-10">
          <p className="text-blue-200 text-sm font-medium mb-1">Welcome back 👋</p>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 break-words">
            {user?.name || "Guest"}
          </h1>
          <p className="text-blue-200 text-sm max-w-md leading-relaxed">
            Manage your products, track your cart, and stay on top of your store — all from one place.
          </p>
        </div>

        <div className="relative z-10 mt-5 sm:mt-6 flex flex-wrap gap-3">
          <a
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-700 text-sm font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors shadow-sm"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V7" />
            </svg>
            Browse Products
          </a>
          <a
            href="/cart"
            className="inline-flex items-center gap-2 bg-white/20 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            View Cart
            {cartItemCount > 0 && (
              <span className="bg-white text-blue-700 text-xs px-1.5 py-0.5 rounded-full font-bold">
                {cartItemCount}
              </span>
            )}
          </a>
        </div>
      </div>

      {/* Stats */}
      <div>
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Overview</h2>
        <DashboardCards totalProducts={totalProducts} cartItems={cartItemCount} />
      </div>

      {/* Quick Start */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Quick Start Guide</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { step: "01", title: "Browse Products", desc: "Explore our catalog and find what you love.", link: "/products" },
            { step: "02", title: "Add to Cart", desc: "Add favorites with a single click.", link: "/cart" },
            { step: "03", title: "Update Profile", desc: "Keep your info up to date.", link: "/profile" },
          ].map((item) => (
            <a
              key={item.step}
              href={item.link}
              className="p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition-all duration-150 group block"
            >
              <div className="text-xs font-bold text-blue-500 mb-1.5">{item.step}</div>
              <div className="text-sm font-semibold text-gray-800 group-hover:text-blue-700 mb-1">{item.title}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{item.desc}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
