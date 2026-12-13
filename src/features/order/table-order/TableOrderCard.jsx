import TableHeader from "./TableHeader";
import TableItemsList from "./TableItemsList";
import TableDiscount from "./TableDiscount";
import TableCalculations from "./TableCalculations";
import TableActions from "./TableActions";
import { useSelector } from "react-redux";
import {
  selectExistingTables,
  updateItemNote,
  updateItemQuantity,
  removeItemFromTable,
  clearOrderItems,
  sendOrderToKitchen,
} from "../orderSlice";
import { useDispatch } from "react-redux";

const TableOrderCard = () => {
  const orderData = useSelector(selectExistingTables);
  const currentTableId = useSelector((state) => state.order.selectedTableId);

  const selectedOrder = orderData.find(
    (order) => order.label === currentTableId,
  );

  const tableOrderStatus = selectedOrder?.orderStatus;

  //destructuring the selected order to get the id, orderItems and orderCalculations
  const { id, orderItems = [], orderCalculations = {} } = selectedOrder ?? {};

  const dispatch = useDispatch();
  function handleQuantityChange(itemId, delta) {
    dispatch(
      updateItemQuantity({
        tableId: currentTableId,
        itemId,
        delta,
      }),
    );
  }

  function handleNoteChange(itemId, note) {
    dispatch(
      updateItemNote({
        tableId: currentTableId,
        itemId,
        note,
      }),
    );
  }

  function handleRemoveItem(itemId) {
    dispatch(
      removeItemFromTable({
        tableId: currentTableId,
        itemId,
      }),
    );
  }

  function handleClearOrder() {
    dispatch(clearOrderItems({ tableId: currentTableId }));
  }

  function handleSendToKitchen() {
    dispatch(sendOrderToKitchen({ tableId: currentTableId }));
  }

  return (
    <aside className="h-fit lg:sticky lg:top-6">
      <div className="overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-sm">
        {!currentTableId ? (
          <div className="px-5 py-25 text-center text-neutral-500">
            <p className="text-md font-medium">
              Select a Table and make a Order
            </p>
          </div>
        ) : (
          <>
            <TableHeader id={id} />
            <TableItemsList
              orderItems={orderItems}
              onQuantityChange={handleQuantityChange}
              onNoteChange={handleNoteChange}
              onRemoveItem={handleRemoveItem}
              quantity={orderItems.quantity}
              tableOrderStatus={tableOrderStatus}
            />
            <TableDiscount orderCalculations={orderCalculations} />
            <TableCalculations orderCalculations={orderCalculations} />
            <TableActions
              handleClearOrder={handleClearOrder}
              handleSendToKitchen={handleSendToKitchen}
              tableOrderStatus={tableOrderStatus}
              tableMainId={id}
            />
          </>
        )}
      </div>
    </aside>
  );
};

export default TableOrderCard;
