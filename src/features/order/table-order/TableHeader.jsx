const TableHeader = ({ currentTable, id }) => {
  return (
    <div className="border-b border-neutral-200 px-5 py-4 bg-neutral-50">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          {currentTable?.label || "Table"}
        </h2>
        <span className="px-2.5 py-1 text-xs font-semibold text-neutral-700 bg-white border border-neutral-200 rounded-full">
          Order {id}
        </span>
      </div>
    </div>
  );
};

export default TableHeader;
