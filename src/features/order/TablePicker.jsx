const TablePicker = () => {
  return (
    <div className="rounded-xl bg-white border border-neutral-300 shadow-sm p-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 1, label: "Table 1", active: false },
          { id: 2, label: "Table 2", active: false },
          { id: 3, label: "Table 3", active: false },
          { id: 4, label: "Table 4", active: true },
          { id: 5, label: "Table 5", active: false },
          {
            id: "takeaway",
            label: "Takeaway",
            active: false,
            variant: "outline",
          },
        ].map((table) => (
          <button
            key={table.id}
            className={`
                    px-4 py-2.5 text-sm font-medium rounded-lg transition-all
                    ${
                      table.active
                        ? "bg-neutral-900 text-white shadow-sm"
                        : table.variant === "outline"
                          ? "border-2 border-neutral-300 text-neutral-700 bg-white hover:bg-neutral-50 hover:border-neutral-400"
                          : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 hover:border-neutral-300"
                    }
                  `}
          >
            {table.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TablePicker;
