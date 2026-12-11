import NewPreparingCard from "./NewPreparingCard";

const PreparingOrders = () => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg shadow-indigo-200/50 ring-1 ring-indigo-200/50">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold text-indigo-900">Preparing</h2>
        <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-xs font-bold text-white">
          1
        </span>
      </div>
      <div className="space-y-3">
        <NewPreparingCard />
        <NewPreparingCard />
      </div>
    </div>
  );
};

export default PreparingOrders;
