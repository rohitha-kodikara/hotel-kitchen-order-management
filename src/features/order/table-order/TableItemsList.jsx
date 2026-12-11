// import { tableOrderItems } from "../../../data/data";
import TableItem from "./TableItem";
import { Clock4 } from "lucide-react";

const TableItemsList = ({
  orderItems,
  onQuantityChange,
  onNoteChange,
  onRemoveItem,
  tableOrderStatus,
}) => {
  if (tableOrderStatus === "confirmed") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-neutral-500">
        <Clock4 size={35} aria-hidden="true" />
        <p className="text-indigo-700 font-medium">
          Order has been sent to the kitchen and is being prepared.
        </p>
      </div>
    );
  }
  if (tableOrderStatus === "preparing") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-neutral-500">
        <Clock4 size={35} aria-hidden="true" />
        <p className="text-indigo-700 font-medium">
          Order is being prepared in the kitchen.
        </p>
      </div>
    );
  }
  if (tableOrderStatus === "ready") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-neutral-500">
        <Clock4 size={35} aria-hidden="true" />
        <p className="text-indigo-700 font-medium">
          Order is ready for pickup.
        </p>
      </div>
    );
  }
  // if (tableOrderStatus === "served") {
  //   return (
  //     <div className="flex flex-col items-center justify-center gap-3 py-8 text-center text-neutral-500">
  //       <Clock4 size={35} aria-hidden="true" />
  //       <p className="text-indigo-700 font-medium">Order has been served.</p>
  //     </div>
  //   );
  // }

  if (orderItems.length === 0) {
    return (
      <p className="py-4 text-center text-neutral-500">
        No items yet. Select an item from the menu.
      </p>
    );
  }

  return (
    <div className="divide-y divide-neutral-200">
      {orderItems.map((orderItem) => (
        <TableItem
          key={orderItem.itemId}
          itemId={orderItem.itemId}
          quantity={orderItem.quantity}
          note={orderItem.note}
          onQuantityChange={onQuantityChange}
          onNoteChange={onNoteChange}
          onRemoveItem={onRemoveItem}
        />
      ))}
    </div>
  );
};

export default TableItemsList;
