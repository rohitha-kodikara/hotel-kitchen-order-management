import {
  bulkDeleteItems,
  bulkUpdateAvailable,
  bulkUpdateSoldOut,
} from "@/features/menu/menuSlice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const useBulkActions = () => {
  //related to bulk action state management
  const [markedItems, setMarkedItems] = useState([]);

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
  return {
    handleSelectItemsForSoldOut,
    handleBulkMarkAsSoldOut,
    handleBulkMarkAsAvailable,
    handleBulkDelete,
    markedItems,
  };
};

export default useBulkActions;
