const NewPreparingCard = () => {
  return (
    <div className="rounded-xl bg-indigo-50 p-4 shadow-sm border border-indigo-200">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">#1041 · Table 2</p>
        <span className="text-xs font-medium text-red-500">12 min · late</span>
      </div>
      <ul className="space-y-1 text-sm">
        <li className="flex items-center justify-between">
          <span>1 × Egg &amp; avocado toast</span>
          <input type="checkbox" className="h-4 w-4 accent-indigo-500" />
        </li>
        <li className="flex items-center justify-between">
          <span>1 × Ceylon black tea</span>
          <input type="checkbox" className="h-4 w-4 accent-indigo-500" />
        </li>
      </ul>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 rounded-lg border border-indigo-200 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50">
          Move back
        </button>
        <button className="flex-[2] rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white hover:bg-indigo-600">
          Mark ready
        </button>
      </div>
    </div>
  );
};

export default NewPreparingCard;
