import TablePicker from "./TablePicker";

import OrderMenu from "./order-menu/OrderMenu";
import TableOrderCard from "./table-order/TableOrderCard";
import { useMenuFilters } from "../../custom-hooks/useMenuFilters";
import Header from "./Header";

import { useDispatch, useSelector } from "react-redux";
import { addItemToTable, currentTableOrder } from "./orderSlice";

const OrderDashboard = () => {
  //getting the current table/takeaway data.
  // const [currentTable, setCurrentTable] = useState(null);
  //used this hook to use same logic for filtering search and category filter.
  const { updateSearchParams, filteredItems, menuCategory } = useMenuFilters();

  // const selectedOrder = useSelector(selectExistingTables).find(
  //   (order) => order.tableId === currentTable?.id,
  // );

  const dispatch = useDispatch();

  const selectedTableData = useSelector(currentTableOrder);

  // console.log(itemsInCurrentTable);
  //get the related table to check whether the added items
  // are already present in the order or not.
  // If not, then add the item to the order.

  function handleAddItem(item) {
    if (selectedTableData?.orderStatus === "confirmed") {
      alert(
        "This Table/Takeaway order has already been confirmed. You cannot add items to it.",
      );
      return;
    }

    const alreadyAdded = (selectedTableData?.orderItems ?? []).some(
      (orderItem) => orderItem.itemId === item.id,
    );

    if (alreadyAdded) {
      alert("Item already added to the order.");
      return;
    }

    dispatch(
      addItemToTable({ tableId: selectedTableData.id, itemId: item.id }),
    );
  }

  return (
    <section className="min-h-screen bg-yellow-100 text-amber-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_380px] lg:px-6 lg:py-8">
        {/* Left: tables + menu */}
        <div className="space-y-5">
          {/* Header card: title + search */}
          <Header updateSearchParams={updateSearchParams} />
          {/* Table picker card */}
          <TablePicker
          // setCurrentTable={setCurrentTable}
          // currentTable={currentTable}
          />

          {/* Category chips + Menu grid merged card */}
          <OrderMenu
            filteredMenuItems={filteredItems}
            updateSearchParams={updateSearchParams}
            menuCategory={menuCategory}
            // currentTable={currentTable}
            handleAddItem={handleAddItem}
          />
        </div>

        {/* Right: current order - contained card */}
        <TableOrderCard
        //  currentTable={currentTable}
        />
      </div>
    </section>
  );
};

export default OrderDashboard;
