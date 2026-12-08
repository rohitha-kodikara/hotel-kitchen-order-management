import MenuItem from "./menuItem/MenuItem";

const ItemList = ({
  setEditingItem,
  editingItem,

  filteredItems,
  markedItems,
  handleSelectItemsForSoldOut,
}) => {
  return (
    <div>
      {filteredItems.length === 0 ? (
        <p className="text-center text-slate-500 py-8 border rounded-2xl">
          No items found.
        </p>
      ) : (
        filteredItems.map((item, index) => (
          <MenuItem
            key={item.id}
            item={item}
            isFirst={index === 0}
            isLast={index === filteredItems.length - 1}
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
