const ServeCard = () => {
  return (
    <div className="rounded-xl bg-emerald-50 p-4 shadow-sm border border-emerald-200">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">#1040 · Table 1</p>
        <span className="text-xs font-medium text-emerald-600">Ready</span>
      </div>
      <ul className="space-y-1 text-sm">
        <li>2 × Butter croissant</li>
        <li>2 × Flat white</li>
      </ul>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 rounded-lg border border-emerald-200 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50">
          Move back
        </button>
        <button className="flex-[2] rounded-lg bg-emerald-500 py-2 text-sm font-semibold text-white hover:bg-emerald-600">
          Mark served
        </button>
      </div>
    </div>
  );
};

export default ServeCard;
