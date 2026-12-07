import MenuHeader from "./MenuHeader";
import MenuItemForm from "./menuform/MenuItemForm";

import MenuItemsToolbar from "./menu-items-toolbar/MenuItemsToolbar";
import BulkActionToolbar from "./BulkActionToolbar";
import ItemList from "./ItemList";
import { useState } from "react";
import { useMenuFilters } from "@/custom-hooks/useMenuFilters";
import { useSelector } from "react-redux";
import {
  bulkDeleteItems,
  bulkUpdateAvailable,
  bulkUpdateSoldOut,
} from "./menuSlice";
import { useDispatch } from "react-redux";

const MenuDashboard = () => {
  //adding a edit mode state to re-use the MenuItemForm for editing purpose.
  const [editingItem, setEditingItem] = useState(null);
  //related to bulk action state management
  const [markedItems, setMarkedItems] = useState([]);

  const { updateSearchParams, fileteredItems } = useMenuFilters();

  const menuItems = useSelector((state) => state.menu.menuItems);

  const dispatch = useDispatch();

  // Function to handle marking multiple items as sold out
  function handleSelectItemsForSoldOut(id, checked) {
    setMarkedItems((previous) => {
      if (checked) {
        //this checks whether the id is already in the array,
        //if not, it adds the id to the array
        return previous.includes(id) ? previous : [...previous, id];
      }

      return previous.filter((markedId) => markedId !== id);
    });
  }

  function handleBulkMarkAsSoldOut() {
    if (markedItems.length === 0) {
      alert("No items with the 'available' status selected for bulk action.");
      return;
    } else {
      /*this will filter the menuItems array to find the items 
     that are marked and not already sold out, 
     then map their names into an array */
      const alreadySoldOutNames = menuItems
        .filter((item) => markedItems.includes(item.id) && !item.available)
        .map((item) => item.itemName);

      if (alreadySoldOutNames.length > 0) {
        alert(`uncheck these items:\n${alreadySoldOutNames.join("\n")}`);
        return;
      }

      dispatch(bulkUpdateSoldOut(markedItems));
      setMarkedItems([]);
    }
  }

  function handleBulkMarkAsAvailable() {
    if (markedItems.length === 0) {
      alert("No items with the 'sold out' status selected for bulk action.");
      return;
    } else {
      /*this will filter the menuItems array to find the items 
     that are marked and not already available, 
     then map their names into an array */
      const alreadyAvailableNames = menuItems
        .filter((item) => markedItems.includes(item.id) && item.available)
        .map((item) => item.itemName);

      if (alreadyAvailableNames.length > 0) {
        alert(`uncheck these items:\n${alreadyAvailableNames.join("\n")}`);
        return;
      }

      dispatch(bulkUpdateAvailable(markedItems));
      setMarkedItems([]);
    }
  }

  // Function to handle bulk deletion of items
  function handleBulkDelete() {
    if (markedItems.length === 0) return;

    dispatch(bulkDeleteItems(markedItems));
    setMarkedItems([]);
  }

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

            <BulkActionToolbar
              markedItems={markedItems}
              handleBulkMarkAsSoldOut={handleBulkMarkAsSoldOut}
              handleBulkMarkAsAvailable={handleBulkMarkAsAvailable}
              handleBulkDelete={handleBulkDelete}
            />

            <ItemList
              setEditingItem={setEditingItem}
              editingItem={editingItem}
              menuItems={fileteredItems}
              markedItems={markedItems}
              handleSelectItemsForSoldOut={handleSelectItemsForSoldOut}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuDashboard;
