import React from "react";

const CategoryChip = ({ cat }) => {
  return (
    <button
      key={cat.id}
      className={`
                      flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all
                      ${
                        cat.active
                          ? "bg-neutral-900 text-white shadow-sm"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200"
                      }
                    `}
    >
      {cat.label}
    </button>
  );
};

export default CategoryChip;
