const BulkActionToolbar = () => {
  return (
    <div className="mb-3 flex items-center justify-between rounded-lg bg-emerald-100 px-4 py-2 text-sm">
      <span className="text-slate-600">2 items selected</span>
      <div className="flex gap-2">
        <button className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
          Mark sold out
        </button>
        <button className="rounded-md bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100">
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
