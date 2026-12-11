import { useDispatch, useSelector } from "react-redux";
import {
  selectOrderItemsWithMenuDetails,
  updateOrderStatusToPreparing,
  updateOrderStatusToServed,
} from "@/features/order/orderSlice";
import { SquareCheckBig } from "lucide-react";

const ServeCard = ({ order }) => {
  const orderItems = useSelector((state) =>
    selectOrderItemsWithMenuDetails(state, order),
  );

  const dispatch = useDispatch();
  const isServed = order.orderStatus === "served";

  function handleMoveBack() {
    dispatch(updateOrderStatusToPreparing({ id: order.id }));
  }
  function handleMarkServed() {
    dispatch(updateOrderStatusToServed({ id: order.id }));
  }

  return (
    <div
      className={`rounded-xl border p-4 shadow-sm ${
        isServed
          ? "border-emerald-200 bg-emerald-50"
          : "border-orange-200 bg-orange-50"
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <p className="font-bold">
          {order.id} · {order.label}
        </p>
        <span
          className={`text-xs font-medium ${
            isServed ? "text-emerald-600" : "text-orange-600"
          }`}
        >
          {isServed ? "Served" : "Ready"}
        </span>
      </div>
      <ul className="space-y-1 text-sm">
        {orderItems.map((item) => (
          <li key={item.id}>
            {item.quantity} × {item.menuItem?.itemName}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex gap-2">
        <button
          onClick={handleMoveBack}
          className="flex-1 rounded-lg border border-emerald-200 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50"
        >
          Move back
        </button>
        <button
          onClick={handleMarkServed}
          disabled={isServed}
          className={`flex-[2] rounded-lg py-2 text-sm font-semibold text-green-900 hover:text-white ${
            isServed
              ? "bg-emerald-500 hover:bg-emerald-600 "
              : "bg-orange-300 hover:bg-orange-600"
          }`}
        >
          {isServed ? (
            <>
              <span className="mr-2 text-white">✓ Done</span>
            </>
          ) : (
            "Mark as served"
          )}
        </button>
      </div>
    </div>
  );
};

export default ServeCard;
