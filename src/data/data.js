const users = [
  {
    id: 1,
    username: "nimal",
    password: "nimal123",
    role: "waiter",
  },
  {
    id: 2,
    username: "kumar",
    password: "kumar123",
    role: "chef",
  },
  {
    id: 3,
    username: "rohitha",
    password: "rohitha123",
    role: "manager",
  },
  {
    id: 4,
    username: "saman",
    password: "saman123",
    role: "waiter",
  },
  {
    id: 5,
    username: "nuwan",
    password: "nuwan123",
    role: "manager",
  },
  {
    id: 6,
    username: "nayana",
    password: "nayana123",
    role: "admin",
  },
];

const menuCategories = [
  { id: "all", label: "All", active: true },
  { id: "coffee", label: "Coffee", active: false },
  { id: "tea", label: "Tea", active: false },
  { id: "bakery", label: "Bakery", active: false },
  { id: "brunch", label: "Brunch", active: false },
  { id: "cold", label: "Cold drinks", active: false },
];

const menuItems = [
  {
    id: 1,
    emoji: "☕",
    name: "Flat white",
    category: "Coffee",
    price: 650,
    available: true,
  },
  {
    id: 2,
    emoji: "🥐",
    name: "Butter croissant",
    category: "Bakery",
    price: 480,
    available: true,
  },
  {
    id: 3,
    emoji: "🍵",
    name: "Ceylon black tea",
    category: "Tea",
    price: 400,
    available: true,
  },
  {
    id: 4,
    emoji: "🍳",
    name: "Egg & avocado toast",
    category: "Brunch",
    price: 1350,
    available: true,
  },
  {
    id: 5,
    emoji: "🧊",
    name: "Iced latte",
    category: "Cold drinks",
    price: 750,
    available: true,
  },
  {
    id: 6,
    emoji: "🍰",
    name: "Chocolate cake",
    category: "Bakery",
    price: 820,
    available: false,
  },
  {
    id: 7,
    emoji: "☕",
    name: "Cappuccino",
    category: "Coffee",
    price: 600,
    available: true,
  },
  {
    id: 8,
    emoji: "🍵",
    name: "Green tea",
    category: "Tea",
    price: 350,
    available: true,
  },
];

// Order related data
const tableOrderItems = [
  {
    name: "Flat white",
    price: 650,
    qty: 2,
    note: "oat milk for one",
  },
  { name: "Butter croissant", price: 480, qty: 1, note: "" },
  { name: "Cappuccino", price: 600, qty: 1, note: "small cup" },
];

const discountOptions = [
  { id: "none", label: "None" },
  { id: "staff", label: "10% staff" },
  { id: "loyalty", label: "15% loyalty" },
  { id: "voucher", label: "Rs. 200 voucher" },
];

const tableButtonData = [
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
];

export {
  users,
  menuCategories,
  menuItems,
  tableOrderItems,
  discountOptions,
  tableButtonData,
};
