import { discountOptions } from "../../../data/data";

const TableDiscount = ({ orderCalculations }) => {
  if (!orderCalculations || Object.keys(orderCalculations).length === 0) {
    return null;
  }
  return (
    <div className="border-t border-neutral-200 px-5 py-4 bg-neutral-50">
      <div className="flex items-center gap-3">
        <label className="text-sm text-neutral-500 whitespace-nowrap">
          Discount
        </label>
        <select className="flex-1 rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition hover:border-neutral-400">
          {discountOptions.map((option, idx) => (
            <option key={idx} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TableDiscount;
