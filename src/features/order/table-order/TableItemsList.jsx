// import { tableOrderItems } from "../../../data/data";
import TableItem from "./TableItem";

const TableItemsList = ({
  orderItems,
  onQuantityChange,
  onNoteChange,
  onRemoveItem,
}) => {
  console.log(orderItems);
  if (orderItems.length === 0) {
    return (
      <p className="text-center text-neutral-500 py-4">
        No items yet. Select an Item from the Menu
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
