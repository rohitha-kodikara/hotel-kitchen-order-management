import NewPreparingCard from "./NewPreparingCard";
import { useSelector } from "react-redux";
import { selectPreparingTableOrders } from "@/features/order/orderSlice";

const PreparingOrders = () => {
  const preparingOrders = useSelector(selectPreparingTableOrders);

  //console.log(preparingOrders);

  return (
    <div className="rounded-2xl bg-white p-4  shadow-lg shadow-indigo-200/50 ring-1 ring-indigo-200/50">
      {preparingOrders.length > 0 ? (
        <>
          <div className="mb-4 flex items-center justify-between ">
            <h2 className="font-semibold text-indigo-900">Preparing</h2>
            <span className="rounded-full bg-indigo-500 px-2.5 py-0.5 text-xs font-bold text-white">
              {preparingOrders.length}
            </span>
          </div>
          <div className="space-y-3">
            {preparingOrders.map((order) => (
              <NewPreparingCard key={order.id} order={order} />
            ))}
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">No preparing orders</p>
      )}
    </div>
  );
};

export default PreparingOrders;
