const CurrentOrder = () => {
  return (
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
                  <p className="font-medium text-neutral-900">{item.name}</p>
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
  );
};

export default CurrentOrder;
