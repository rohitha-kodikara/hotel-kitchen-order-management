import React from "react";

const OrderDashboard = () => {
  return (
    <section className="min-h-screen bg-yellow-100 text-amber-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_380px] lg:px-6 lg:py-8">
        {/* Left: tables + menu */}
        <div className="space-y-5">
          {/* Header card: title + search */}
          <div className="rounded-xl bg-white border border-neutral-300 shadow-sm p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                  Take an order
                </h1>
                <p className="text-sm text-neutral-500 mt-0.5">
                  Pick a table, then tap items to add them
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search menu..."
                  className="w-full rounded-lg border border-neutral-300 bg-white px-10 py-2.5 text-sm placeholder-neutral-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition hover:border-neutral-400"
                />
              </div>
            </div>
          </div>

          {/* Table picker card */}
          <div className="rounded-xl bg-white border border-neutral-300 shadow-sm p-5">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 1, label: "Table 1", active: false },
                { id: 2, label: "Table 2", active: false },
                { id: 3, label: "Table 3", active: false },
                { id: 4, label: "Table 4", active: true },
                { id: 5, label: "Table 5", active: false },
                {
                  id: "takeaway",
                  label: "Takeaway",
                  active: false,
                  variant: "outline",
                },
              ].map((table) => (
                <button
                  key={table.id}
                  className={`
                    px-4 py-2.5 text-sm font-medium rounded-lg transition-all
                    ${
                      table.active
                        ? "bg-neutral-900 text-white shadow-sm"
                        : table.variant === "outline"
                          ? "border-2 border-neutral-300 text-neutral-700 bg-white hover:bg-neutral-50 hover:border-neutral-400"
                          : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300"
                    }
                  `}
                >
                  {table.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category chips + Menu grid merged card */}
          <div className="rounded-xl bg-white border border-neutral-300 shadow-sm overflow-hidden">
            {/* Category chips at top */}
            <div className="p-5 border-b border-neutral-200 bg-neutral-50/50">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {[
                  { id: "all", label: "All", active: true },
                  { id: "coffee", label: "Coffee", active: false },
                  { id: "tea", label: "Tea", active: false },
                  { id: "bakery", label: "Bakery", active: false },
                  { id: "brunch", label: "Brunch", active: false },
                  { id: "cold", label: "Cold drinks", active: false },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    className={`
                      flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all
                      ${
                        cat.active
                          ? "bg-neutral-900 text-white shadow-sm"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200"
                      }
                    `}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Menu grid below */}
            <div className="p-5">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {[
                  {
                    emoji: "☕",
                    name: "Flat white",
                    category: "Coffee",
                    price: 650,
                    available: true,
                  },
                  {
                    emoji: "🥐",
                    name: "Butter croissant",
                    category: "Bakery",
                    price: 480,
                    available: true,
                  },
                  {
                    emoji: "🍵",
                    name: "Ceylon black tea",
                    category: "Tea",
                    price: 400,
                    available: true,
                  },
                  {
                    emoji: "🍳",
                    name: "Egg & avocado toast",
                    category: "Brunch",
                    price: 1350,
                    available: true,
                  },
                  {
                    emoji: "🧊",
                    name: "Iced latte",
                    category: "Cold drinks",
                    price: 750,
                    available: true,
                  },
                  {
                    emoji: "🍰",
                    name: "Chocolate cake",
                    category: "Bakery",
                    price: 820,
                    available: false,
                  },
                  {
                    emoji: "☕",
                    name: "Cappuccino",
                    category: "Coffee",
                    price: 600,
                    available: true,
                  },
                  {
                    emoji: "🍵",
                    name: "Green tea",
                    category: "Tea",
                    price: 350,
                    available: true,
                  },
                ].map((item) => (
                  <button
                    key={item.name}
                    disabled={!item.available}
                    className={`
                    relative group p-4 text-left rounded-lg transition-all
                    ${
                      item.available
                        ? "bg-white border-2 border-neutral-200 hover:border-amber-300 hover:shadow-lg hover:-translate-y-0.5"
                        : "bg-neutral-50 border-2 border-neutral-200 opacity-60 cursor-not-allowed"
                    }
                  `}
                  >
                    <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-neutral-100 text-3xl">
                      {item.emoji}
                    </div>
                    <p className="font-medium text-neutral-900">{item.name}</p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {item.category}
                    </p>
                    <p className="mt-2 font-semibold text-neutral-900">
                      Rs. {item.price.toLocaleString()}
                    </p>
                    {!item.available && (
                      <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-neutral-50/90">
                        <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
                          Sold out
                        </span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: current order - contained card */}
        <aside className="h-fit lg:sticky lg:top-6">
          <div className="rounded-xl bg-white border border-neutral-300 shadow-sm overflow-hidden">
            {/* Order header */}
            <div className="border-b border-neutral-200 px-5 py-4 bg-neutral-50">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Table 4</h2>
                <span className="px-2.5 py-1 text-xs font-semibold text-neutral-700 bg-white border border-neutral-200 rounded-full">
                  Order #1042
                </span>
              </div>
            </div>

            {/* Order items */}
            <div className="divide-y divide-neutral-200">
              {[
                {
                  name: "Flat white",
                  price: 650,
                  qty: 2,
                  note: "oat milk for one",
                },
                { name: "Butter croissant", price: 480, qty: 1, note: "" },
              ].map((item, idx) => (
                <div key={idx} className="p-5 last:border-b-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-neutral-900">
                        {item.name}
                      </p>
                      <p className="text-sm text-neutral-500">
                        Rs. {item.price.toLocaleString()} each
                      </p>
                    </div>
                    <button className="flex-shrink-0 text-sm text-neutral-400 hover:text-red-500 transition font-medium">
                      Remove
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <button className="h-9 w-9 rounded-lg bg-neutral-100 text-neutral-700 font-semibold hover:bg-neutral-200 transition flex items-center justify-center">
                        −
                      </button>
                      <span className="w-10 text-center text-sm font-semibold text-neutral-900">
                        {item.qty}
                      </span>
                      <button className="h-9 w-9 rounded-lg bg-neutral-100 text-neutral-700 font-semibold hover:bg-neutral-200 transition flex items-center justify-center">
                        +
                      </button>
                    </div>
                    <p className="font-semibold text-neutral-900">
                      Rs. {(item.price * item.qty).toLocaleString()}
                    </p>
                  </div>
                  <input
                    type="text"
                    placeholder="Add a note (e.g. oat milk)"
                    defaultValue={item.note}
                    className="mt-3 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm placeholder-neutral-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition hover:border-neutral-400"
                  />
                </div>
              ))}
              {/* Empty state */}
              {false && (
                <div className="py-12 text-center text-neutral-400 border-t border-neutral-200">
                  <p className="text-sm">No items yet</p>
                  <p className="text-xs mt-1">
                    Select a table and add items from the menu
                  </p>
                </div>
              )}
            </div>

            {/* Discount */}
            <div className="border-t border-neutral-200 px-5 py-4 bg-neutral-50">
              <div className="flex items-center gap-3">
                <label className="text-sm text-neutral-500 whitespace-nowrap">
                  Discount
                </label>
                <select className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition hover:border-neutral-400">
                  <option>None</option>
                  <option>10% staff</option>
                  <option>15% loyalty</option>
                  <option>Rs. 200 voucher</option>
                </select>
              </div>
            </div>

            {/* Totals */}
            <div className="border-t border-neutral-200 px-5 py-5 space-y-2.5 bg-neutral-50">
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Subtotal</span>
                <span>Rs. 1,780</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Discount</span>
                <span className="text-neutral-900">− Rs. 0</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-600">
                <span>Service charge (10%)</span>
                <span>Rs. 178</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-neutral-200 text-lg font-semibold text-neutral-900">
                <span>Total</span>
                <span>Rs. 1,958</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="border-t border-neutral-200 px-5 py-5 bg-white">
              <div className="flex gap-3">
                <button className="flex-1 rounded-xl border-2 border-neutral-300 bg-white py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition">
                  Clear order
                </button>
                <button className="flex-[2] rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition shadow-sm hover:shadow-md">
                  Send to kitchen
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default OrderDashboard;
