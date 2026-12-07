import BulkDelete from "./BulkDelete";

const BulkActionToolbar = ({
  handleBulkMarkAsSoldOut,
  handleBulkMarkAsAvailable,
  markedItems,
  handleBulkDelete,
}) => {
  return (
    <div className="mb-3 flex items-center justify-between rounded-lg bg-gray-200 px-4 py-2 text-sm">
      <span className="text-slate-600">
        {markedItems.length > 0 ? markedItems.length : "No"} items selected
      </span>
      <div className="flex gap-2">
        <button
          onClick={handleBulkMarkAsSoldOut}
          className="rounded-md bg-red-300 text-black shadow-2xl px-3 py-1 font-medium  border-2  ring-emerald-200 hover:bg-orange-400 hover:text-white"
        >
          Mark sold out
        </button>
        <button
          onClick={handleBulkMarkAsAvailable}
          className="rounded-md bg-green-300 text-black shadow-2xl px-3 py-1 font-medium  ring-1 ring-emerald-200 hover:bg-green-600 hover:text-white"
        >
          Mark available
        </button>

        <BulkDelete onClick={handleBulkDelete} markedItems={markedItems} />
      </div>
    </div>
  );
};

export default BulkActionToolbar;
