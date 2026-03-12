import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import CartItem from "../Components/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeItem, total } = useContext(CartContext);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = total;
  const shipping = subtotal > 0 ? 4.99 : 0;
  const grandTotal = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 sm:py-28 text-center px-4">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-50 rounded-2xl flex items-center justify-center mb-5">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
        <p className="text-sm text-gray-500 mb-6 max-w-xs">
          Browse products to find something you love.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-md shadow-blue-100"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Your Cart</h1>
          <p className="text-sm text-gray-500 mt-0.5">{itemCount} item{itemCount !== 1 ? "s" : ""}</p>
        </div>
        <Link
          to="/products"
          className="self-start sm:self-auto text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Continue Shopping
        </Link>
      </div>

      {/* Main layout: items + summary */}
      <div className="flex flex-col lg:flex-row gap-5 sm:gap-6">
        {/* Cart Items */}
        <div className="flex-1 flex flex-col gap-3">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-base font-bold text-gray-900 mb-5">Order Summary</h2>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({itemCount} item{itemCount !== 1 ? "s" : ""})</span>
                <span className="font-medium text-gray-800">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-800">${shipping.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 my-1" />
              <div className="flex justify-between text-gray-900 font-bold text-base">
                <span>Total</span>
                <span className="text-blue-600">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm rounded-xl transition-all duration-150 shadow-md shadow-blue-100">
              Proceed to Checkout
            </button>

            <p className="mt-3 text-center text-xs text-gray-400">
              Secure checkout · SSL encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
