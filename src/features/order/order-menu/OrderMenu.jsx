import CategoryChipList from "./CategoryChipList";
import MenuItemList from "./MenuItemList";

const OrderMenu = ({ filteredMenuItems, updateSearchParams, menuCategory }) => {
  return (
    <div className="rounded-xl bg-white border border-neutral-300 shadow-sm overflow-hidden">
      {/* Category chips at top */}
      <CategoryChipList
        updateSearchParams={updateSearchParams}
        menuCategory={menuCategory}
      />
      {/* Menu grid below */}
      <MenuItemList filteredMenuItems={filteredMenuItems} />
    </div>
  );
};

export default OrderMenu;
