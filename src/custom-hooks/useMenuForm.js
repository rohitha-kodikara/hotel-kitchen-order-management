import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMenuItem, updateMenuItem } from "../features/menu/menuSlice";
import { INITIAL_FORM_DATA } from "../features/menu/menuform/menuFormDefaults";
import { validateMenuForm } from "../features/menu/menuform/menuFormValidation";

export function useMenuForm(editingItem, setEditingItem) {
  //assign edit object data to formData if editingItem is not null.
  const [formData, setFormData] = useState(
    editingItem ? { ...editingItem } : INITIAL_FORM_DATA,
  );
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();

  //obtain menuItems to check for duplicates
  const menuItems = useSelector((state) => state.menu.menuItems);

  //update one field of the form
  function handleChange(field, value) {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  }

  //reset form data and errors
  function resetForm() {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setEditingItem(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validateMenuForm(formData, menuItems, editingItem);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const newMenuItem = {
      itemName: formData.itemName.trim(),
      category: formData.category,
      price: Number(formData.price),
      prepTime: Number(formData.prepTime),
      emoji: formData.emoji,
      available: formData.available,
    };

    // If editingItem is not null, update the existing item; otherwise, add a new item
    if (editingItem) {
      dispatch(
        updateMenuItem({ id: editingItem.id, updatedData: newMenuItem }),
      );
      setEditingItem(null);
    } else {
      dispatch(addMenuItem(newMenuItem));
    }

    resetForm();
  }

  return {
    formData,
    errors,
    handleChange,
    handleSubmit,
    handleCancel: resetForm,
  };
}
