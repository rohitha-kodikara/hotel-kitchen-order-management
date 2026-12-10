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

const TableOrderCard = ({ currentTable }) => {
  const orderData = useSelector(selectExistingTables);
  const selectedOrder = orderData.find(
    (order) => order.tableId === currentTable?.id,
  );

  const tableOrderStatus = useSelector((state) => {
    const order = state.order.tableOrders.find(
      (order) => order.tableId === currentTable?.id,
    );
    return order?.orderStatus;
  });
  // console.log(getOrderStatus);

  //destructuring the selected order to get the id, orderItems and orderCalculations
  const { id, orderItems = [], orderCalculations = {} } = selectedOrder ?? {};

  const dispatch = useDispatch();
  function handleQuantityChange(itemId, delta) {
    dispatch(
      updateItemQuantity({
        tableId: currentTable.id,
        itemId,
        delta,
      }),
    );
  }

  function handleNoteChange(itemId, note) {
    dispatch(
      updateItemNote({
        tableId: currentTable.id,
        itemId,
        note,
      }),
    );
  }

  function handleRemoveItem(itemId) {
    dispatch(
      removeItemFromTable({
        tableId: currentTable.id,
        itemId,
      }),
    );
  }

  function handleClearOrder() {
    dispatch(clearOrderItems({ tableId: currentTable.id }));
  }

  function handleSendToKitchen() {
    dispatch(sendOrderToKitchen({ tableId: currentTable.id }));
  }

  return (
    <aside className="h-fit lg:sticky lg:top-6">
      <div className="overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-sm">
        {!currentTable ? (
          <div className="px-5 py-25 text-center text-neutral-500">
            <p className="text-md font-medium">
              Select a Table and make a Order
            </p>
          </div>
        ) : (
          <>
            <TableHeader currentTable={currentTable} id={id} />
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
            />
          </>
        )}
      </div>
    </aside>
  );
};

export default TableOrderCard;
