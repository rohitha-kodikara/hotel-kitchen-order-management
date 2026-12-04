import { menuCategories } from "../../../data/data";
import CategoryChip from "./CategoryChip";

const CategoryChipList = () => {
  return (
    <div className="p-5 border-b border-neutral-200 bg-neutral-50/50">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {menuCategories.map((cat) => (
          <CategoryChip cat={cat} key={cat.id} />
        ))}
      </div>
    </div>
  );
};

export default CategoryChipList;
