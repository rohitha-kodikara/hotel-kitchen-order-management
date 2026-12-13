import { menuItems } from "../../../data/data";
import { useSelector } from "react-redux";

import { Trash } from "lucide-react";

const TableItem = ({
  itemId,
  note,
  onQuantityChange,
  quantity,
  onNoteChange,
  onRemoveItem,
}) => {
  //temporary solution
  const item = menuItems.find((menuItem) => menuItem.id === itemId);
  //the menuItem data comes from menuSlice according to the itemId
  //and remaining data like quantity and note comes from the orderSlice according to the itemId.
  // const item = useSelector((state) =>
  //   state.menu.menuItems.find((menuItem) => menuItem.id === itemId),
  // );
  if (!item) return null;

  return (
    <div key={itemId} className="p-5 last:border-b-0">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-neutral-900">{item.itemName}</p>
          <p className="text-sm text-neutral-500">
            Rs. {item.price.toLocaleString()} each
          </p>
        </div>
        <button
          onClick={() => onRemoveItem(itemId)}
          className="flex-shrink-0 text-sm bg-red-500/80 px-2 py-2 rounded-md text-white hover:text-white hover:bg-red-600 transition font-medium"
        >
          <Trash size={18} />
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onQuantityChange(itemId, -1)}
            className="h-9 w-9 rounded-lg bg-neutral-100 text-neutral-700 font-semibold hover:bg-neutral-200 transition flex items-center justify-center"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-semibold text-neutral-900">
            {quantity}
          </span>
          <button
            onClick={() => onQuantityChange(itemId, 1)}
            className="h-9 w-9 rounded-lg bg-neutral-100 text-neutral-700 font-semibold hover:bg-neutral-200 transition flex items-center justify-center"
          >
            +
          </button>
        </div>
        <p className="font-semibold text-neutral-900">
          Rs. {(item.price * quantity).toLocaleString()}
        </p>
      </div>
      <input
        type="text"
        placeholder="Add a note (e.g. oat milk)"
        value={note}
        className="mt-3 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm placeholder-neutral-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition hover:border-neutral-400"
        onChange={(e) => onNoteChange(itemId, e.target.value)}
      />
    </div>
  );
};

export default TableItem;
