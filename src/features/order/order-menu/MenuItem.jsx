import { useSelector } from "react-redux";

const MenuItem = ({ item, handleAddItem }) => {
  const currentTableId = useSelector((state) => state.order.selectedTableId);

  function displayEmptyTableMessage() {
    if (!currentTableId) {
      alert("Please select a table before adding items to the order.");
    } else {
      handleAddItem(item);
    }
  }

  return (
    <button
      onClick={displayEmptyTableMessage}
      key={item.id}
      disabled={!item.available}
      className={`
                    relative group p-4 text-left rounded-lg transition-all
                    ${
                      item.available
                        ? "bg-white border-2 border-neutral-200 hover:border-amber-300 hover:shadow-lg hover:-translate-y-0.5"
                        : "bg-neutral-50 border-2 border-neutral-200 opacity-60 cursor-not-allowed"
                    }
                  `}
    >
      <div className="mb-3 flex h-20 items-center justify-center rounded-lg bg-neutral-100 text-3xl">
        {item.emoji}
      </div>
      <p className="font-medium text-neutral-900">{item.itemName}</p>
      <p className="text-xs text-neutral-500 mt-0.5">{item.category}</p>
      <p className="mt-2 font-semibold text-neutral-900">
        Rs. {item.price.toLocaleString()}
      </p>
      {!item.available && (
        <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-neutral-50/90">
          <span className="text-xs font-semibold text-red-500 uppercase tracking-wider">
            Sold out
          </span>
        </span>
      )}
    </button>
  );
};

export default MenuItem;
