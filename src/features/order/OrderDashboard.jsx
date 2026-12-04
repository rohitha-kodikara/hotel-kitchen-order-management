import TablePicker from "./TablePicker";
import OrderHeader from "./Header";
import OrderMenu from "./order-menu/OrderMenu";
import TableOrderCard from "./table-order/TableOrderCard";

const OrderDashboard = () => {
  return (
    <section className="min-h-screen bg-yellow-100 text-amber-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[1fr_380px] lg:px-6 lg:py-8">
        {/* Left: tables + menu */}
        <div className="space-y-5">
          {/* Header card: title + search */}
          <OrderHeader />
          {/* Table picker card */}
          <TablePicker />

          {/* Category chips + Menu grid merged card */}
          <OrderMenu />
        </div>

        {/* Right: current order - contained card */}
        <TableOrderCard />
      </div>
    </section>
  );
};

export default OrderDashboard;
