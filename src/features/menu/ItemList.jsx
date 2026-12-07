import MenuItem from "./menuItem/MenuItem";

const ItemList = ({ setEditingItem, editingItem, menuItems }) => {
  return (
    <div>
      {menuItems.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          setEditingItem={setEditingItem}
          editingItem={editingItem}
        />
      ))}
    </div>
  );
};

export default ItemList;
