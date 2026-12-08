import { menuCategories } from "../../../data/data";
import CategoryChip from "./CategoryChip";

const CategoryChipList = ({ updateSearchParams, menuCategory }) => {
  return (
    <div className="p-5 border-b border-neutral-200 bg-neutral-50/50">
      <div className="flex gap-2 overflow-x-auto pb-1">
        <CategoryChip
          label="All"
          value="all"
          selected={menuCategory === "all"}
          updateSearchParams={updateSearchParams}
        />

        {menuCategories.map((cat) => (
          <CategoryChip
            key={cat.id}
            label={cat.label}
            value={cat.label}
            selected={menuCategory === cat.label}
            updateSearchParams={updateSearchParams}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryChipList;
