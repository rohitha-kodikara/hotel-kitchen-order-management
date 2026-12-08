import React from "react";

const CategoryChip = ({ label, value, selected, updateSearchParams }) => {
  return (
    <button
      onClick={() => updateSearchParams("category", value)}
      key={value}
      className={`
                      flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-all
                      ${
                        selected
                          ? "bg-neutral-900 text-white shadow-sm"
                          : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200"
                      }
                    `}
    >
      {label}
    </button>
  );
};

export default CategoryChip;
