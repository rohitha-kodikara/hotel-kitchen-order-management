import { tableButtonData } from "../../data/data";
import { useDispatch, useSelector } from "react-redux";
import {
  createTable,
  createTakeaway,
  selectExistingTables,
  setCurrentTable,
} from "./orderSlice";

const TablePicker = () => {
  const dispatch = useDispatch();
  // Get all existing tables and takeaway orders from the Redux store
  const existingTables = useSelector(selectExistingTables);

  function createTableForOrder(table) {
    // If the table already exists in Redux, don't create another order.
    const alreadyExists = existingTables.some(
      (order) => (order.label ?? order.label) === table.label,
    );

    //if the table is a takeaway order, use createTakeaway, otherwise use createTable
    const createOrder = table.type === "table" ? createTable : createTakeaway;

    if (!alreadyExists) {
      dispatch(createOrder(table));
    }

    dispatch(setCurrentTable({ id: table.label }));
  }

  const selectedTable = useSelector((state) => state.order.selectedTableId);

  return (
    <div className="rounded-xl bg-white border border-neutral-300 shadow-sm p-5">
      <div className="flex flex-wrap gap-2">
        {tableButtonData.map((table) => (
          <button
            onClick={() => createTableForOrder(table)}
            key={table.id}
            className={`
                    px-4 py-2.5 text-sm font-medium rounded-lg transition-all
                    ${
                      selectedTable?.label === table.label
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
