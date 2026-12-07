import { menuCategories } from "../../../data/data";
import { useMenuForm } from "../../../custom-hooks/useMenuForm";

const MenuItemForm = ({ editingItem, setEditingItem }) => {
  const { formData, errors, handleChange, handleSubmit, handleCancel } =
    useMenuForm(editingItem, setEditingItem);

  return (
    <form
      onSubmit={handleSubmit}
      className={`h-fit rounded-2xl ${editingItem ? "bg-amber-100" : "bg-white"} border-2 p-5 shadow-lg shadow-emerald-200/50 ring-1 ring-emerald-200/50`}
    >
      <h2 className="mb-4 text-lg font-bold">
        {editingItem ? "Edit Item" : "Add New Item"}
      </h2>

      <label className="mb-1 block text-sm font-medium text-slate-600">
        Item name
      </label>
      <input
        value={formData.itemName}
        onChange={(e) => handleChange("itemName", e.target.value)}
        type="text"
        placeholder="e.g. Cappuccino"
        className="mb-3 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
      />
      <span className="text-sm text-red-500">{errors.itemName}</span>

      <label className="mb-1 block text-sm font-medium text-slate-600">
        Category
      </label>
      <select
        value={formData.category}
        onChange={(e) => handleChange("category", e.target.value)}
        className="mb-3 w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
      >
        <option value="" disabled>
          Select a category
        </option>
        {menuCategories.map((category) => (
          <option key={category.id}>{category.label}</option>
        ))}
      </select>
      <span className="text-sm text-red-500">{errors.category}</span>

      <div className="mb-3 grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Price (Rs.)
          </label>
          <input
            value={formData.price}
            onChange={(e) => handleChange("price", e.target.value)}
            type="number"
            placeholder="0"
            className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
          />
          <span className="text-sm text-red-500">{errors.price}</span>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">
            Prep time (min)
          </label>
          <input
            value={formData.prepTime}
            onChange={(e) => handleChange("prepTime", e.target.value)}
            type="number"
            placeholder="5"
            className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
          />
          <span className="text-sm text-red-500">{errors.prepTime}</span>
        </div>
      </div>

      <label className="mb-1 block text-sm font-medium text-slate-600">
        Emoji
      </label>
      <input
        value={formData.emoji}
        onChange={(e) => handleChange("emoji", e.target.value)}
        type="text"
        maxLength={2}
        className="mb-3 w-20 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-center text-lg outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 hover:border-emerald-400 transition-colors"
      />
      <span className="text-sm text-red-500">{errors.emoji}</span>

      <label className="mb-4 flex items-center gap-2 text-sm text-slate-600">
        <input
          checked={formData.available}
          onChange={(e) => handleChange("available", e.target.checked)}
          type="checkbox"
          className="h-4 w-4 accent-emerald-500"
        />
        <span className="text-sm text-red-500">{errors.available}</span>
        Available to order
      </label>

      <button
        type="submit"
        className="w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white hover:bg-emerald-600"
      >
        {editingItem ? "Update item" : "Add item"}
      </button>
      <button
        onClick={handleCancel}
        type="button"
        className="bg-white mt-2 w-full rounded-xl border border-emerald-200 py-2.5 text-sm font-semibold text-slate-600 hover:bg-emerald-50"
      >
        {editingItem ? "Cancel edit" : "Reset form"}
      </button>
    </form>
  );
};

export default MenuItemForm;
