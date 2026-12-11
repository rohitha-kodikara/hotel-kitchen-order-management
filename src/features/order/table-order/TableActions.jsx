import OrderConfirmationDialog from "./OrderConfirmationDialog";

const TableActions = ({
  handleClearOrder,
  handleSendToKitchen,
  tableOrderStatus,
}) => {
  return (
    <div className="border-t border-neutral-200 px-5 py-5 bg-white">
      <div className="flex gap-3">
        <button
          className="flex-1 rounded-xl border-2 border-neutral-300 bg-white py-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:border-neutral-400 transition"
          onClick={handleClearOrder}
        >
          Clear order
        </button>
        {/* <button
          onClick={handleSendToKitchen}
          className="flex-[2] rounded-xl bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition shadow-sm hover:shadow-md"
        >
          Send to kitchen
        </button> */}
        <OrderConfirmationDialog
          tableOrderStatus={tableOrderStatus}
          onClick={handleSendToKitchen}
        />
      </div>
    </div>
  );
};

export default TableActions;
