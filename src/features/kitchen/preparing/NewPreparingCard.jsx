import { useDispatch, useSelector } from "react-redux";
import {
  selectOrderItemsWithMenuDetails,
  sendOrderToKitchen,
  updateOrderStatusToReady,
} from "@/features/order/orderSlice";
import { useState, useEffect } from "react";

const NewPreparingCard = ({ order }) => {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const initialUpdate = setTimeout(() => setNow(Date.now()), 0);
    const intervalId = setInterval(() => setNow(Date.now()), 60_000);

    return () => {
      clearTimeout(initialUpdate);
      clearInterval(intervalId);
    };
  }, []);

  const updatedAtMs = Date.parse(order.updatedAt);
  const minutesAgo =
    now === null || Number.isNaN(updatedAtMs)
      ? null
      : Math.max(0, Math.floor((now - updatedAtMs) / 60_000));

  const orderItems = useSelector((state) =>
    selectOrderItemsWithMenuDetails(state, order),
  );

  const dispatch = useDispatch();

  function handleMarkReady() {
    dispatch(updateOrderStatusToReady({ id: order.id }));
  }

  //use the same action to backward the order status from preparing to confirmed
  function handleBackwardToConfirmed() {
    dispatch(sendOrderToKitchen({ tableId: order.tableId }));
  }

  return (
    <div className="rounded-xl bg-indigo-50 p-4 shadow-sm border border-indigo-200">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">
          {order.id} · {order.label}
        </p>
        <span className="text-xs font-medium text-red-500">
          {minutesAgo} min · late
        </span>
      </div>
      <ul className="space-y-1 text-sm">
        {orderItems.map((item) => (
          <li key={item.id} className="flex items-center justify-between">
            <span>
              {" "}
              {item.quantity} × {item.menuItem?.itemName}{" "}
            </span>
            <input type="checkbox" className="h-4 w-4 accent-indigo-500" />
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleBackwardToConfirmed}
          className="flex-1 rounded-lg border border-indigo-200 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
        >
          Move back
        </button>
        <button
          onClick={handleMarkReady}
          className="flex-[2] rounded-lg bg-indigo-500 py-2 text-sm font-semibold text-white hover:bg-indigo-600"
        >
          Mark ready
        </button>
      </div>
    </div>
  );
};

export default NewPreparingCard;
