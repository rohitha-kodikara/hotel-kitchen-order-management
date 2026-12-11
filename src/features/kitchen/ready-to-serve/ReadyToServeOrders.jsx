import { useSelector } from "react-redux";
import ServeCard from "./ServeCard";
import { selectReadyToServeTableOrders } from "@/features/order/orderSlice";

const ReadyToServeOrders = () => {
  const readyToServeOrders = useSelector(selectReadyToServeTableOrders);

  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold text-emerald-900">Ready to serve</h2>
        <span className="rounded-full bg-emerald-500 px-2.5 py-0.5 text-xs font-bold text-white">
          {readyToServeOrders.length}
        </span>
      </div>
      <div className="space-y-3">
        {readyToServeOrders.map((order) => (
          <ServeCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default ReadyToServeOrders;
