import React from "react";

const MenuHeader = () => {
  return (
    <div className="mb-6 rounded-2xl bg-white p-5 shadow-md ring-1 ring-emerald-200/50">
      <h1 className="text-2xl font-bold text-slate-900">Menu manager</h1>
      <p className="text-sm text-slate-500 mt-1">
        Add dishes, change prices and mark items sold out
      </p>
    </div>
  );
};

export default MenuHeader;
