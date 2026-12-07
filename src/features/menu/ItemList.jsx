import { useState } from "react";
import MenuItem from "./menuItem/MenuItem";

const ItemList = ({
  setEditingItem,
  editingItem,
  menuItems,
  markedItems,
  handleSelectItemsForSoldOut,
}) => {
  return (
    <div>
      {menuItems.length === 0 ? (
        <p className="text-center text-slate-500 py-8 border rounded-2xl">
          No items found.
        </p>
      ) : (
        menuItems.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            isFirst={index === 0}
            isLast={index === menuItems.length - 1}
            setEditingItem={setEditingItem}
            editingItem={editingItem}
            markedItems={markedItems}
            handleSelectItemsForSoldOut={handleSelectItemsForSoldOut}
          />
        ))
      )}
    </div>
  );
};

export default ItemList;
