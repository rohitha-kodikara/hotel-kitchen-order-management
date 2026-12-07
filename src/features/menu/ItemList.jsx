import MenuItem from "./menuItem/MenuItem";

const ItemList = ({ setEditingItem, editingItem, menuItems }) => {
  return (
    <div>
      {menuItems.length === 0 ? (
        <p className="text-center text-slate-500 py-8 border rounded-2xl">
          No items found.
        </p>
      ) : (
        menuItems.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            setEditingItem={setEditingItem}
            editingItem={editingItem}
          />
        ))
      )}
    </div>
  );
};

export default ItemList;
