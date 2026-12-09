// import { tableOrderItems } from "../../../data/data";
import TableItem from "./TableItem";

const TableItemsList = ({ orderItems }) => {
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
      {orderItems.map((itemId, item) => (
        <TableItem key={itemId} itemId={itemId} />
      ))}
    </div>
  );
};

export default TableItemsList;
