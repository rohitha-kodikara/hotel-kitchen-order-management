import NewOrderCard from "./NewOrderCard";

const NewOrders = () => {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg shadow-sky-200/50 ring-1 ring-sky-200/50">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold text-sky-900">New</h2>
        <span className="rounded-full bg-sky-500 px-2.5 py-0.5 text-xs font-bold text-white">
          2
        </span>
      </div>
      <div className="space-y-3">
        <NewOrderCard />
        <NewOrderCard />
      </div>
    </div>
  );
};

export default NewOrders;
