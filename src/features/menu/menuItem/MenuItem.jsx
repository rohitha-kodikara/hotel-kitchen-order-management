import { MoveDown, MoveUp } from "lucide-react";
import { useDispatch } from "react-redux";
import DeleteMenuItem from "./DeleteMenuItem";
import { deleteMenuItem, moveItemDown, moveItemUp } from "../menuSlice";
import { useState } from "react";
import { updatePriceChange } from "../menuSlice";
import { useSelector } from "react-redux";

const MenuItem = ({
  item,
  setEditingItem,
  editingItem,
  markedItems,
  handleSelectItemsForSoldOut,
  isFirst,
  isLast,
}) => {
  // State to manage direct price change input
  const [directPriceChange, setDirectPriceChange] = useState(
    Number(item.price).toFixed(2),
  );

  const menuItemPrice = useSelector(
    (state) =>
      state.menu.menuItems.find((menuItem) => menuItem.id === item.id)?.price,
  );

  const dispatch = useDispatch();
  function handleEdit() {
    setEditingItem(item);
  }

  function handleDelete(id) {
    dispatch(deleteMenuItem(id));
  }

  //direct price change handler
  function handlePriceChange() {
    const value = directPriceChange.trim();
    const newPrice = Number(value);

    if (!value || !Number.isFinite(newPrice) || newPrice <= 0) {
      setDirectPriceChange(Number(item.price).toFixed(2));
      return;
    } else {
      setDirectPriceChange(null);
    }

    dispatch(updatePriceChange({ id: item.id, newPrice }));
  }

  return (
    <div
      className={`flex items-center gap-3 border-b border-emerald-200 py-3  ${editingItem?.id === item.id ? "bg-amber-100" : ""}   px-2`}
    >
      <input
        checked={markedItems.includes(item.id)}
        onChange={(event) =>
          handleSelectItemsForSoldOut(item.id, event.target.checked)
        }
        type="checkbox"
        className="h-4 w-4 accent-emerald-500"
      />
      <span className="text-2xl">{item.emoji}</span>
      <div className="flex-1">
        <p className="font-semibold">{item.itemName}</p>
        <p className="text-xs text-slate-500">
          {item.itemName} · {item.prepTime} min prep
        </p>
      </div>
      <input
        type="number"
        value={
          directPriceChange !== null
            ? directPriceChange
            : Number(menuItemPrice).toFixed(2)
        }
        onChange={(e) => setDirectPriceChange(e.target.value)}
        onBlur={handlePriceChange}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
          }
        }}
        className="w-24 rounded-lg border border-emerald-300 bg-white px-2 py-1 text-right text-sm outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-300 hover:border-emerald-400 transition-colors"
      />

      <button
        className={`rounded-md bg-emerald-100 px-3 py-1 text-xs font-semibold ${item.available ? "bg-emerald-200" : "bg-red-200"}`}
      >
        {item.available ? "Available" : "Sold out"}
      </button>
      <div className="flex gap-1">
        <button
          onClick={() => dispatch(moveItemUp(item.id))}
          disabled={isFirst}
          className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300"
        >
          <MoveUp className="p-1" />
        </button>
        <button
          onClick={() => dispatch(moveItemDown(item.id))}
          disabled={isLast}
          className="h-7 w-7 rounded-md border border-emerald-300 bg-emerald-200 text-slate-700 hover:bg-emerald-300"
        >
          <MoveDown className="p-1" />
        </button>
      </div>
      <button
        onClick={handleEdit}
        className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
      >
        Edit
      </button>
      <DeleteMenuItem onClick={() => handleDelete(item.id)} />
    </div>
  );
};

export default MenuItem;
