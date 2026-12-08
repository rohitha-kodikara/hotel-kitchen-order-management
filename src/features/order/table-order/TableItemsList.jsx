import { tableOrderItems } from "../../../data/data";
import TableItem from "./TableItem";

const TableItemsList = () => {
  return (
    <div className="divide-y divide-neutral-200">
      {tableOrderItems.map((item, idx) => (
        <TableItem item={item} idx={idx} key={item.id} />
      ))}
      {/* Empty state */}
      {/* {false && (
        <div className="py-12 text-center text-neutral-400 border-t border-neutral-200">
          <p className="text-sm">No items yet</p>
          <p className="text-xs mt-1">
            Select a table and add items from the menu
          </p>
        </div>
      )} */}
    </div>
  );
};

export default TableItemsList;
