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
  { id: "coffee", label: "Coffee", active: false },
  { id: "tea", label: "Tea", active: false },
  { id: "bakery", label: "Bakery", active: false },
  { id: "brunch", label: "Brunch", active: false },
  { id: "cold", label: "Cold drinks", active: false },
];

const menuItems = [
  {
    available: true,
    category: "Bakery",
    emoji: "🧀",
    id: "wrf2oxVaZIbg14u69WEj9",
    itemName: "garlic edited",
    prepTime: 6,
    price: 650,
  },
  {
    available: true,
    category: "Coffee",
    emoji: "☕",
    id: "8fR2kQm7xL9vP3aT6dWc",
    itemName: "Flat white",
    prepTime: 4,
    price: 650,
  },
  {
    available: true,
    category: "Bakery",
    emoji: "🥐",
    id: "N4cT7mQ2pL8xV5aR1dKz",
    itemName: "Butter croissant",
    prepTime: 5,
    price: 480,
  },
  {
    available: true,
    category: "Tea",
    emoji: "🍵",
    id: "p6Yw3Bv9Hk2Dq8mA5rJc",
    itemName: "Ceylon black tea",
    prepTime: 3,
    price: 400,
  },
  {
    available: true,
    category: "Brunch",
    emoji: "🍳",
    id: "L2aF8xQ4nV7cM1pD9kRw",
    itemName: "Egg & avocado toast",
    prepTime: 12,
    price: 1350,
  },
  {
    available: true,
    category: "Cold drinks",
    emoji: "🧊",
    id: "v9Kc5Rz2Wm7P1aQ8dN4x",
    itemName: "Iced latte",
    prepTime: 5,
    price: 750,
  },
  {
    available: false,
    category: "Bakery",
    emoji: "🍰",
    id: "M3dH7qB1xT9aC4wP6nR2",
    itemName: "Chocolate cake",
    prepTime: 1,
    price: 820,
  },
  {
    available: true,
    category: "Coffee",
    emoji: "☕",
    id: "q5Vn8Lz3aP1xD7mR4cK2",
    itemName: "Cappuccino",
    prepTime: 5,
    price: 600,
  },
  {
    available: false,
    category: "Tea",
    emoji: "🍵",
    id: "D8mQ2kW5rN1vA7cP4xL9",
    itemName: "Green tea",
    prepTime: 3,
    price: 350,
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
