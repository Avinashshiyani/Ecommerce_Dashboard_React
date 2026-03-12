const DashboardCards = ({ totalProducts, cartItems }) => {
    const cards = [
        {
            label: "Total Products",
            value: totalProducts || "—",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 10V7" />
                </svg>
            ),
            color: "bg-blue-50 text-blue-600",
            borderColor: "border-blue-100",
            sub: "+12% this month",
        },
        {
            label: "Cart Items",
            value: cartItems,
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            color: "bg-violet-50 text-violet-600",
            borderColor: "border-violet-100",
            sub: "Items added",
        },
        {
            label: "Active Session",
            value: "Live",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            color: "bg-emerald-50 text-emerald-600",
            borderColor: "border-emerald-100",
            sub: "Authenticated",
        },
        {
            label: "Store Status",
            value: "Open",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            color: "bg-amber-50 text-amber-600",
            borderColor: "border-amber-100",
            sub: "All systems go",
        },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {cards.map((card) => (
                <div
                    key={card.label}
                    className={`bg-white rounded-xl border ${card.borderColor} shadow-sm p-4 sm:p-5 flex flex-col gap-3 hover:shadow-md transition-shadow duration-200`}
                >
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide leading-snug">
                            {card.label}
                        </p>
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${card.color}`}>
                            {card.icon}
                        </div>
                    </div>
                    <div>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900">{card.value}</p>
                        <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{card.sub}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default DashboardCards;
