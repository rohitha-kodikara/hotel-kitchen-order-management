import { MoveDown, MoveUp } from "lucide-react";

const MenuDashboard = () => {
  return (
    <section className="min-h-screen bg-emerald-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header Card */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-md ring-1 ring-emerald-200/50">
          <h1 className="text-2xl font-bold text-slate-900">Menu manager</h1>
          <p className="text-sm text-slate-500 mt-1">
            Add dishes, change prices and mark items sold out
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Add / edit form */}
          <form className="h-fit rounded-2xl bg-white p-5 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
            <h2 className="mb-4 text-lg font-bold">Add new item</h2>

            <label className="mb-1 block text-sm font-medium text-slate-600">
              Item name
            </label>
            <input
              type="text"
              placeholder="e.g. Cappuccino"
              className="mb-3 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
            />

            <label className="mb-1 block text-sm font-medium text-slate-600">
              Category
            </label>
            <select className="mb-3 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors">
              <option>Coffee</option>
              <option>Tea</option>
              <option>Bakery</option>
              <option>Brunch</option>
              <option>Cold drinks</option>
            </select>

            <div className="mb-3 grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Price (Rs.)
                </label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-600">
                  Prep time (min)
                </label>
                <input
                  type="number"
                  placeholder="5"
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            <label className="mb-1 block text-sm font-medium text-slate-600">
              Emoji
            </label>
            <input
              type="text"
              placeholder="☕"
              maxLength={2}
              className="mb-3 w-20 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-center text-lg outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
            />

            <label className="mb-4 flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                defaultChecked
                className="h-4 w-4 accent-emerald-500"
              />
              Available to order
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white hover:bg-emerald-600"
            >
              Add to menu
            </button>
            <button
              type="button"
              className="mt-2 w-full rounded-xl border border-emerald-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-emerald-50"
            >
              Cancel edit
            </button>
          </form>

          {/* Menu list */}
          <div className="rounded-2xl bg-white p-5 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Search items..."
                className="min-w-48 flex-1 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
              />
              <select className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors">
                <option>All categories</option>
                <option>Coffee</option>
                <option>Tea</option>
                <option>Bakery</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-emerald-500 border-emerald-300 rounded focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
                Sold out only
              </label>
            </div>

            <div className="mb-3 flex items-center justify-between rounded-lg bg-emerald-100 px-4 py-2 text-sm">
              <span className="text-slate-600">2 items selected</span>
              <div className="flex gap-2">
                <button className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
                  Mark sold out
                </button>
                <button className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
                  Mark available
                </button>
                <button className="rounded-md bg-red-50 px-3 py-1 font-medium text-red-500 ring-1 ring-red-200 hover:bg-red-100">
                  Delete
                </button>
              </div>
            </div>

            <div className="divide-y divide-emerald-50">
              <div className="flex items-center gap-3 py-3">
                <input type="checkbox" className="h-4 w-4 accent-emerald-500" />
                <span className="text-2xl">☕</span>
                <div className="flex-1">
                  <p className="font-semibold">Flat white</p>
                  <p className="text-xs text-slate-500">Coffee · 4 min prep</p>
                </div>
                <input
                  type="number"
                  defaultValue={650}
                  className="w-24 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-right text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
                <button className="rounded-md bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Available
                </button>
                <div className="flex gap-1">
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveUp className="p-1" />
                  </button>
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveDown className="p-1" />
                  </button>
                </div>
                <button className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-100">
                  Edit
                </button>
                <button className="rounded-md border border-red-200 bg-red-50 px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-100">
                  Delete
                </button>
              </div>

              <div className="flex items-center gap-3 py-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-emerald-500"
                />
                <span className="text-2xl">🥐</span>
                <div className="flex-1">
                  <p className="font-semibold">Butter croissant</p>
                  <p className="text-xs text-slate-500">Bakery · 2 min prep</p>
                </div>
                <input
                  type="number"
                  defaultValue={480}
                  className="w-24 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-right text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
                <button className="rounded-md bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Available
                </button>
                <div className="flex gap-1">
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveUp className="p-1" />
                  </button>
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveDown className="p-1" />
                  </button>
                </div>
                <button className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-100">
                  Edit
                </button>
                <button className="rounded-md border border-red-200 bg-red-50 px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-100">
                  Delete
                </button>
              </div>

              <div className="flex items-center gap-3 py-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-emerald-500"
                />
                <span className="text-2xl">🍰</span>
                <div className="flex-1">
                  <p className="font-semibold">Chocolate cake</p>
                  <p className="text-xs text-slate-500">Bakery · 1 min prep</p>
                </div>
                <input
                  type="number"
                  defaultValue={820}
                  className="w-24 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-right text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
                />
                <button className="rounded-md bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                  Sold out
                </button>
                <div className="flex gap-1">
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveUp className="p-1" />
                  </button>
                  <button className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300">
                    <MoveDown className="p-1" />
                  </button>
                </div>
                <button className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-100">
                  Edit
                </button>
                <button className="rounded-md border border-red-200 bg-red-50 px-2 py-1 text-sm font-medium text-red-600 hover:bg-red-100">
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuDashboard;
