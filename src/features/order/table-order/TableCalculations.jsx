const TableCalculations = ({ orderCalculations }) => {
  if (!orderCalculations || Object.keys(orderCalculations).length === 0) {
    return null;
  }

  return (
    <div className="border-t border-neutral-200 px-5 py-5 space-y-2.5 bg-neutral-50">
      <div className="flex justify-between text-sm text-neutral-600">
        <span>Subtotal</span>
        <span>Rs.0.00</span>
      </div>
      <div className="flex justify-between text-sm text-neutral-600">
        <span>Discount</span>
        <span className="text-neutral-900">− Rs. 0.00</span>
      </div>
      <div className="flex justify-between text-sm text-neutral-600">
        <span>Service charge (10%)</span>
        <span>Rs. 0.00</span>
      </div>
      <div className="flex justify-between pt-2 border-t border-neutral-200 text-lg font-semibold text-neutral-900">
        <span>Total</span>
        <span>Rs. 0.00</span>
      </div>
    </div>
  );
};

export default TableCalculations;
