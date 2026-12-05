import { menuCategories } from "../../../data/data";

export const MAX_MENU_PRICE = 10000;
export const MAX_PREP_TIME = 120;

export const INITIAL_FORM_DATA = {
  itemName: "",
  category: menuCategories[0].label,
  price: 0,
  prepTime: 5,
  emoji: "☕",
  available: true,
};
