import { MAX_MENU_PRICE, MAX_PREP_TIME } from "./menuFormDefaults";

//shared check for price and prep time (both must be whole numbers above zero)
//returns an error message, or "" when the value is valid
function validatePositiveInteger(value, label, max, maxMessage) {
  const input = String(value).trim();
  const number = Number(input);

  if (!input) return `${label} is required.`;
  if (!Number.isFinite(number)) return `Enter a valid ${label.toLowerCase()}.`;
  if (number < 0) return `${label} cannot be negative.`;
  if (label === "Price") {
    return "";
  }
  if (!Number.isInteger(number)) return `${label} must be a whole number.`;
  if (number === 0) return `${label} must be greater than zero.`;
  if (number > max) return maxMessage;
  return "";
}

//pure function:this only returns an errors object
//an empty object means the form is valid
export function validateMenuForm(formData, menuItems, editingItem) {
  const errors = {};

  //item name (required + duplicate check)
  const normalizedName = formData.itemName.trim().toLowerCase();

  if (!normalizedName) {
    errors.itemName = "Item name is required.";
  } else {
    //check for duplicates, ignoring the item being edited (if any)
    const isDuplicate = menuItems.some(
      (item) =>
        item.id !== editingItem?.id &&
        item.itemName.trim().toLowerCase() === normalizedName,
    );

    if (isDuplicate) {
      errors.itemName = "An item with this name already exists.";
    }
  }

  //category
  if (!formData.category.trim()) errors.category = "Category is required.";

  //emoji
  if (!formData.emoji.trim()) errors.emoji = "Emoji is required.";

  const priceError = validatePositiveInteger(
    formData.price,
    "Price",
    MAX_MENU_PRICE,
    `Price cannot exceed ${MAX_MENU_PRICE}.`,
  );
  if (priceError) errors.price = priceError;

  //prep time
  const prepTimeError = validatePositiveInteger(
    formData.prepTime,
    "Prep time",
    MAX_PREP_TIME,
    `Prep time cannot exceed ${MAX_PREP_TIME} minutes.`,
  );
  if (prepTimeError) errors.prepTime = prepTimeError;

  return errors;
}
