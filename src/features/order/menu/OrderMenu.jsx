import CategoryChipList from "./CategoryChipList";
import MenuItemList from "./MenuItemList";

const OrderMenu = () => {
  return (
    <div className="rounded-xl bg-white border border-neutral-300 shadow-sm overflow-hidden">
      {/* Category chips at top */}
      <CategoryChipList />
      {/* Menu grid below */}
      <MenuItemList />
    </div>
  );
};

export default OrderMenu;
