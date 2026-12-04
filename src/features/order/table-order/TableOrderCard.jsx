import TableHeader from "./TableHeader";
import TableItemsList from "./TableItemsList";
import TableDiscount from "./TableDiscount";
import TableCalculations from "./TableCalculations";
import TableActions from "./TableActions";

const TableOrderCard = () => {
  return (
    <aside className="h-fit lg:sticky lg:top-6">
      <div className="rounded-xl bg-white border border-neutral-300 shadow-sm overflow-hidden">
        {/* Order header */}
        <TableHeader />
        {/* Order items */}
        <TableItemsList />

        {/* Discount */}
        <TableDiscount />

        {/* Totals */}
        <TableCalculations />

        {/* Action buttons */}
        <TableActions />
      </div>
    </aside>
  );
};

export default TableOrderCard;
