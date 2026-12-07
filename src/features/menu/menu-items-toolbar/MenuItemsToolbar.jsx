import { menuCategories } from "../../../data/data";

const MenuItemsToolbar = ({ updateSearchParams }) => {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <input
        onChange={(e) => updateSearchParams("search", e.target.value)}
        type="text"
        placeholder="Search items..."
        className="min-w-48 flex-1 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
      />
      <select
        onChange={(e) => updateSearchParams("category", e.target.value)}
        className="rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
      >
        <option value="all">All categories</option>
        {menuCategories.map((category) => (
          <option key={category.id}>{category.label}</option>
        ))}
      </select>
      <label className="flex items-center gap-2 text-sm text-slate-600">
        <input
          type="checkbox"
          onChange={(e) =>
            updateSearchParams("soldOut", e.target.checked.toString())
          }
          className="h-4 w-4 accent-emerald-500 border-emerald-300 rounded focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
        />
        Sold out only
      </label>
    </div>
  );
};

export default MenuItemsToolbar;
