import MenuHeader from "./MenuHeader";
import MenuItemForm from "./menuform/MenuItemForm";

import MenuItemsToolbar from "./MenuItemsToolbar";
import BulkActionToolbar from "./BulkActionToolbar";
import ItemList from "./ItemList";

const MenuDashboard = () => {
  return (
    <section className="min-h-screen bg-emerald-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header Card */}
        <MenuHeader />

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Add / edit form */}
          <MenuItemForm />

          {/* Menu list */}
          <div className="rounded-2xl bg-white p-5 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
            <MenuItemsToolbar />

            <BulkActionToolbar />

            <ItemList />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuDashboard;
