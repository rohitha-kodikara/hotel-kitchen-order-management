import MenuHeader from "./MenuHeader";
import MenuItemForm from "./menuform/MenuItemForm";

import MenuItemsToolbar from "./menu-items-toolbar/MenuItemsToolbar";
import BulkActionToolbar from "./BulkActionToolbar";
import ItemList from "./ItemList";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { useMenuFilters } from "@/custom-hooks/useMenuFilters";

const MenuDashboard = () => {
  //adding a edit mode state to re-use the MenuItemForm for editing purpose.
  const [editingItem, setEditingItem] = useState(null);

  const { updateSearchParams, fileteredItems } = useMenuFilters();

  return (
    <section className="min-h-screen bg-emerald-100 p-6 text-slate-800">
      <div className="mx-auto max-w-6xl">
        {/* Header Card */}
        <MenuHeader />

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Add / edit form */}
          <MenuItemForm
            editingItem={editingItem}
            key={editingItem?.id}
            setEditingItem={setEditingItem}
          />

          {/* Menu list */}
          <div className="rounded-2xl bg-white p-5 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50">
            <MenuItemsToolbar updateSearchParams={updateSearchParams} />

            <BulkActionToolbar />

            <ItemList
              setEditingItem={setEditingItem}
              editingItem={editingItem}
              menuItems={fileteredItems}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuDashboard;
