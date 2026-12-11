import {
  selectOrderItemsWithMenuDetails,
  updateOrderStatusToPreparing,
} from "@/features/order/orderSlice";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const NewOrderCard = ({ order }) => {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const initialUpdate = setTimeout(() => setNow(Date.now()), 0);
    const intervalId = setInterval(() => setNow(Date.now()), 60_000);

    return () => {
      clearTimeout(initialUpdate);
      clearInterval(intervalId);
    };
  }, []);

  const items = useSelector((state) =>
    selectOrderItemsWithMenuDetails(state, order),
  );

  const updatedAtMs = Date.parse(order.updatedAt);
  const minutesAgo =
    now === null || Number.isNaN(updatedAtMs)
      ? null
      : Math.max(0, Math.floor((now - updatedAtMs) / 60_000));

  //update order status
  const dispatch = useDispatch();
  function handleStatusToPreparing() {
    dispatch(updateOrderStatusToPreparing({ id: order.id }));
  }

  return (
    <div className="rounded-xl bg-sky-50 p-4 shadow-sm border border-sky-200">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">
          {order.id} · {order.label}
        </p>
        <span className="text-xs font-medium text-slate-400">
          {minutesAgo} min ago
        </span>
      </div>
      <ul className="space-y-1 text-sm">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between">
            <span>
              {item.quantity} × {item.menuItem?.itemName}{" "}
              <span className="mt-2 rounded-lg bg-yellow-50 px-3 py-1.5 text-xs text-yellow-700">
                {item.note}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <button
        onClick={handleStatusToPreparing}
        className="mt-3 w-full rounded-lg bg-sky-500 py-2 text-sm font-semibold text-white hover:bg-sky-600"
      >
        Start preparing
      </button>
    </div>
  );
};

export default NewOrderCard;
