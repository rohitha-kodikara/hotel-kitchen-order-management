import Header from "./KitchenHeader";
import NewOrders from "./new/NewOrders";
import PreparingOrders from "./preparing/PreparingOrders";
import ReadyToServeOrders from "./ready-to-serve/ReadyToServeOrders";

const KitchenDashboard = () => {
  return (
    <section className="min-h-screen bg-sky-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header Card */}
        <Header />

        <div className="grid items-start gap-5 md:grid-cols-3">
          {/* New */}
          <NewOrders />

          {/* Preparing */}
          <PreparingOrders />

          {/* Ready */}
          <ReadyToServeOrders />
        </div>
      </div>
    </section>
  );
};

export default KitchenDashboard;
