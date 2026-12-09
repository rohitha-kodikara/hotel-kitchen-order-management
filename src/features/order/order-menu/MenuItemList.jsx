import MenuItem from "./MenuItem";

const MenuItemList = ({ filteredMenuItems, currentTable, handleAddItem }) => {
  return (
    <div className="p-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {filteredMenuItems.map((item) => (
          <MenuItem
            item={item}
            key={item.id}
            currentTable={currentTable}
            handleAddItem={handleAddItem}
          />
        ))}
      </div>
    </div>
  );
};

export default MenuItemList;
