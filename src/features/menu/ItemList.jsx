import { useSelector } from "react-redux";
import MenuItem from "./menuItem/MenuItem";

const ItemList = ({ setEditingItem }) => {
  const menuItems = useSelector((state) => state.menu.menuItems);
  return (
    <div className="divide-y divide-emerald-50">
      {menuItems.map((item) => (
        <MenuItem key={item.id} item={item} setEditingItem={setEditingItem} />
      ))}

      {/* <div className="flex items-center gap-3 py-3">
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
      </div> */}
    </div>
  );
};

export default ItemList;
