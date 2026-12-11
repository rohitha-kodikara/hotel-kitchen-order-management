const NewOrderCard = () => {
  return (
    <div className="rounded-xl bg-sky-50 p-4 shadow-sm border border-sky-200">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">#1042 · Table 4</p>
        <span className="text-xs font-medium text-slate-400">2 min ago</span>
      </div>
      <ul className="space-y-1 text-sm">
        <li className="flex justify-between">
          <span>2 × Flat white</span>
        </li>
        <li className="flex justify-between">
          <span>1 × Butter croissant</span>
        </li>
      </ul>
      <p className="mt-2 rounded-lg bg-yellow-50 px-3 py-1.5 text-xs text-yellow-700">
        Note: oat milk for one
      </p>
      <button className="mt-3 w-full rounded-lg bg-sky-500 py-2 text-sm font-semibold text-white hover:bg-sky-600">
        Start preparing
      </button>
    </div>
  );
};

export default NewOrderCard;
