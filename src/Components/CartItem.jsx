import toast from "react-hot-toast";

const CartItem = ({ item, increaseQty, decreaseQty, removeItem }) => {
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow duration-200">
            {/* Mobile: stacked, Desktop: side-by-side */}
            <div className="flex gap-4 items-start sm:items-center">
                {/* Image */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 p-2">
                    <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain mix-blend-multiply"
                    />
                </div>

                {/* Title + Price */}
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug">{item.title}</p>
                    <p className="text-xs text-gray-400 capitalize mt-0.5">{item.category}</p>
                    <p className="text-base font-bold text-blue-600 mt-1">${item.price.toFixed(2)}</p>
                </div>

                {/* Remove button – top right on mobile */}
                <button
                    onClick={() => {
                        removeItem(item.id);
                        toast.error("Item removed", {
                            style: { borderRadius: "10px", background: "#1e293b", color: "#f8fafc", fontSize: "13px" },
                        });
                    }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150 shrink-0 sm:hidden"
                    title="Remove item"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            {/* Bottom row: qty controls + subtotal + desktop remove */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => {
                            decreaseQty(item.id);
                            toast("Quantity decreased", {
                                icon: "−",
                                style: { borderRadius: "10px", background: "#1e293b", color: "#f8fafc", fontSize: "13px" },
                            });
                        }}
                        className="w-8 h-8 rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-600 font-bold transition-colors text-base"
                    >
                        −
                    </button>
                    <span className="w-6 text-center text-sm font-semibold text-gray-800">{item.quantity}</span>
                    <button
                        onClick={() => {
                            increaseQty(item.id);
                            toast("Quantity increased", {
                                icon: "+",
                                style: { borderRadius: "10px", background: "#1e293b", color: "#f8fafc", fontSize: "13px" },
                            });
                        }}
                        className="w-8 h-8 rounded-md border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-600 font-bold transition-colors text-base"
                    >
                        +
                    </button>
                </div>

                {/* Subtotal + Desktop Remove */}
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className="text-sm font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-xs text-gray-400">subtotal</p>
                    </div>
                    {/* Remove – desktop only */}
                    <button
                        onClick={() => {
                            removeItem(item.id);
                            toast.error("Item removed", {
                                style: { borderRadius: "10px", background: "#1e293b", color: "#f8fafc", fontSize: "13px" },
                            });
                        }}
                        className="hidden sm:flex w-8 h-8 rounded-lg items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-150"
                        title="Remove item"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartItem;
