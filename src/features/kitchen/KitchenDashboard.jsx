import React from "react";

const KitchenDashboard = () => {
  return (
    <section className="min-h-screen bg-sky-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header Card */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-md ring-1 ring-sky-200/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Kitchen board
              </h1>
              <p className="text-sm text-slate-500">
                Orders sent from the floor appear here
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Search by table or item..."
                className="w-56 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:bg-white transition-colors"
              />
              <select className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:bg-white transition-colors">
                <option>Oldest first</option>
                <option>Newest first</option>
                <option>By table</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" className="h-4 w-4 accent-sky-500" />
                Show served
              </label>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* New */}
          <div className="rounded-2xl bg-white p-4 shadow-lg shadow-sky-200/50 ring-1 ring-sky-200/50">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-sky-900">New</h2>
              <span className="rounded-full bg-sky-500 px-2.5 py-0.5 text-xs font-bold text-white">
                2
              </span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-sky-50 p-4 shadow-sm border border-sky-200">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">#1042 · Table 4</p>
                  <span className="text-xs font-medium text-slate-400">
                    2 min ago
                  </span>
                </div>
                <ul className="space-y-1 text-sm">
                  <li className="flex justify-between">
                    <span>2 × Flat white</span>
                  </li>
                  <li className="flex justify-between">
                    <span>1 × Butter croissant</span>
                  </li>
                </ul>
                <p className="mt-2 rounded-lg bg-yellow-50 px-3 py-1.5 text-xs text-yellow-700">
                  Note: oat milk for one
                </p>
                <button className="mt-3 w-full rounded-lg bg-sky-500 py-2 text-sm font-semibold text-white hover:bg-sky-600">
                  Start preparing
                </button>
              </div>

              <div className="rounded-xl bg-white p-4 shadow-sm border border-sky-200">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">#1043 · Takeaway</p>
                  <span className="text-xs font-medium text-slate-400">
                    just now
                  </span>
                </div>
                <ul className="space-y-1 text-sm">
                  <li>1 × Iced latte</li>
                </ul>
                <button className="mt-3 w-full rounded-lg bg-sky-500 py-2 text-sm font-semibold text-white hover:bg-sky-600">
                  Start preparing
                </button>
              </div>
            </div>
          </div>

          {/* Preparing */}
          <div className="rounded-2xl bg-white p-4 shadow-lg shadow-indigo-200/50 ring-1 ring-indigo-200/50">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-indigo-900">Preparing</h2>
              <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-xs font-bold text-white">
                1
              </span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-indigo-50 p-4 shadow-sm border border-indigo-200">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">#1041 · Table 2</p>
                  <span className="text-xs font-medium text-red-500">
                    12 min · late
                  </span>
                </div>
                <ul className="space-y-1 text-sm">
                  <li className="flex items-center justify-between">
                    <span>1 × Egg &amp; avocado toast</span>
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-indigo-500"
                    />
                  </li>
                  <li className="flex items-center justify-between">
                    <span>1 × Ceylon black tea</span>
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-indigo-500"
                    />
                  </li>
                </ul>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 rounded-lg border border-indigo-200 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50">
                    Move back
                  </button>
                  <button className="flex-[2] rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white hover:bg-indigo-600">
                    Mark ready
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Ready */}
          <div className="rounded-2xl bg-white p-4 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-emerald-900">Ready to serve</h2>
              <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-bold text-white">
                1
              </span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-emerald-50 p-4 shadow-sm border border-emerald-200">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-bold">#1040 · Table 1</p>
                  <span className="text-xs font-medium text-emerald-600">
                    Ready
                  </span>
                </div>
                <ul className="space-y-1 text-sm">
                  <li>2 × Butter croissant</li>
                  <li>2 × Flat white</li>
                </ul>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 rounded-lg border border-emerald-200 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50">
                    Move back
                  </button>
                  <button className="flex-[2] rounded-lg bg-emerald-500 py-2 text-sm font-semibold text-white hover:bg-emerald-600">
                    Mark served
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KitchenDashboard;
