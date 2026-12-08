import TablePicker from "./TablePicker";
import OrderHeader from "./Header";
import OrderMenu from "./order-menu/OrderMenu";
import TableOrderCard from "./table-order/TableOrderCard";
import { useSearchParams } from "react-router-dom";
import { menuItems } from "../../data/data";

const OrderDashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchMenuItem = searchParams.get("itemSearch");

  function updateSearchParams(key, value) {
    const params = new URLSearchParams(searchParams);

    if (value === null || value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params);
  }

  const filteredMenuItems = searchMenuItem
    ? menuItems.filter((item) =>
        item.itemName.toLowerCase().includes(searchMenuItem.toLowerCase()),
      )
    : menuItems;

  return (
    <section className="min-h-screen bg-yellow-100 text-amber-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_380px] lg:px-6 lg:py-8">
        {/* Left: tables + menu */}
        <div className="space-y-5">
          {/* Header card: title + search */}
          <OrderHeader updateSearchParams={updateSearchParams} />
          {/* Table picker card */}
          <TablePicker />

          {/* Category chips + Menu grid merged card */}
          <OrderMenu filteredMenuItems={filteredMenuItems} />
        </div>

        {/* Right: current order - contained card */}
        <TableOrderCard />
      </div>
    </section>
  );
};

export default OrderDashboard;
