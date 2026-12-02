const MenuItemForm = () => {
  return (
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
  );
};

export default MenuItemForm;
