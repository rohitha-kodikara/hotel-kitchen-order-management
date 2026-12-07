const BulkActionToolbar = ({
  handleBulkMarkAsSoldOut,
  handleBulkMarkAsAvailable,
}) => {
  return (
    <div className="mb-3 flex items-center justify-between rounded-lg bg-emerald-100 px-4 py-2 text-sm">
      <span className="text-slate-600">2 items selected</span>
      <div className="flex gap-2">
        <button
          onClick={handleBulkMarkAsSoldOut}
          className="rounded-md bg-amber-100 shadow-2xl px-3 py-1 font-medium text-green-700 border-3 ring-1 ring-emerald-200 hover:bg-amber-600 hover:text-white"
        >
          Mark sold out
        </button>
        <button
          onClick={handleBulkMarkAsAvailable}
          className="rounded-md bg-amber-100 shadow-2xl px-3 py-1 font-medium text-green-700 border-3 ring-1 ring-emerald-200 hover:bg-amber-600 hover:text-white"
        >
          Mark available
        </button>
        <button className="rounded-md bg-red-50 px-3 py-1 font-medium text-red-500 ring-1 ring-red-200 hover:bg-red-100">
          Delete
        </button>
      </div>
    </div>
  );
};

export default BulkActionToolbar;
