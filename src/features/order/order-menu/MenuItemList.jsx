import MenuItem from "./MenuItem";
import { menuItems } from "../../../data/data";

const MenuItemList = () => {
  return (
    <div className="p-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {menuItems.map((item) => (
          <MenuItem item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default MenuItemList;
