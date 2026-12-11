const KitchenHeader = () => {
  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-md ring-1 ring-sky-200/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Kitchen board</h1>
          <p className="text-sm text-slate-500">
            Orders sent from the floor appear here
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Search by table or item..."
            className="w-56 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:bg-white transition-colors"
          />
          <select className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200 focus:bg-white transition-colors">
            <option>Oldest first</option>
            <option>Newest first</option>
            <option>By table</option>
          </select>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input type="checkbox" className="h-4 w-4 accent-sky-500" />
            Show served
          </label>
        </div>
      </div>
    </div>
  );
};

export default KitchenHeader;
