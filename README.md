# ☕ Brew & Co POS

A café Point-of-Sale system built with **React + Redux Toolkit**, where waiters take orders, the kitchen prepares them, and the manager controls the menu.

---
<img width="1917" height="997" alt="image" src="https://github.com/user-attachments/assets/2bf71827-c3cf-44b2-a87e-f9392401bc44" />



## 📌 Project Overview

> This project was built **mainly to practice Redux state management** — designing slices, sharing state between different dashboards, and keeping the whole app in sync.

> **Please note:** The UI of this project was **generated with AI**. The authentication part (login) is also **not a focus** of this project and is only a simple mock to switch between user roles.

Brew & Co POS has three types of users, and each one has their own dashboard:

| User    | Dashboard         | Purpose                                      |
| ------- | ----------------- | -------------------------------------------- |
| Waiter  | Order Dashboard   | Take orders for tables or takeaway           |
| Chef    | Kitchen Dashboard | Prepare orders sent from the floor           |
| Manager | Menu Manager      | Add, edit and control the menu items         |

Because all three dashboards share the same Redux store, a change made by one user (for example, the manager marking an item as sold out, or the waiter sending an order) is reflected for the others straight away.

### 🛠️ Tech Stack

- **React** (with **Vite**)
- **Redux Toolkit** (state management)
- **Tailwind CSS** (styling)
- **shadcn/ui** (UI components)
- **Lucide React** (icons)

---

## ✨ Project Features

### 🧑‍💼 Manager – Menu Manager Dashboard
<img width="1886" height="1020" alt="image" src="https://github.com/user-attachments/assets/b7958b32-a92c-429f-a95e-0da77254dfd5" />


- **Add new items** with name, category, price (Rs.), prep time (minutes) and emoji
- Set whether an item is **available to order**
- **Edit** or **delete** existing items
- **Update prices inline** directly from the list
- Mark items as **Available** or **Sold out**
- **Bulk actions** – select multiple items to mark sold out, mark available, or delete
- **Reorder** menu items using the up/down arrows
- **Search** items by name
- **Filter** by category or by **sold out only**

### 🧑‍🍽️ Waiter – Order Dashboard
<img width="1896" height="1011" alt="image" src="https://github.com/user-attachments/assets/cf47a533-4bc9-4d89-a7df-8ad272cad43d" />


- Pick a **table** (Table 1–5) or choose **Takeaway**
- Browse the menu with **category filters** (Coffee, Tea, Bakery, Brunch, Cold drinks)
- **Search** the menu by item name
- Tap an item to **add it to the order**
- Change **quantities** with + / – buttons or remove items
- Add a **note** to any item (e.g. "oat milk")
- Live **line totals** and order total
- Sold out items are shown as unavailable and cannot be added
- **Send to Kitchen** – the order appears instantly on the chef's board
- Once sent, the order is locked and shows an **"In Kitchen"** status
- **Clear order** to start over
- Tap the Mark served button to update the orderStatus
  

### 🧑‍🍳 Chef – Kitchen Dashboard
<img width="1907" height="975" alt="image" src="https://github.com/user-attachments/assets/9229f28d-8e73-4086-8fcc-d67885756706" />


- View all orders sent from the floor on a **Kitchen board** with three columns: **New**, **Preparing** and **Ready to serve**
- Each column shows a live **order count**
- Order cards show the order number, table (or takeaway), time since the order was placed, items with quantities, and notes
- Move orders through the workflow: **Start preparing → Mark ready **
- **Move back** an order to the previous stage if a mistake was made
- Tick off **individual items** while an order is being prepared
- Orders that take too long are flagged as **late**
- **Search** orders by table or item name
- **Sort** orders (oldest first)
- **Show served** toggle to view completed orders

---
## Redux Devtools shows the structure of each Slice.

-menuSlice
<img width="1887" height="882" alt="image" src="https://github.com/user-attachments/assets/0adcb443-7f2f-4777-8fcb-6286f5de1732" />
<img width="1861" height="961" alt="image" src="https://github.com/user-attachments/assets/5d355b2a-8146-4403-8651-9961dd770ac4" />

-orderSlice
<img width="1883" height="920" alt="image" src="https://github.com/user-attachments/assets/8f0321a5-f254-4958-90df-1a38ea260615" />
<img width="1812" height="921" alt="image" src="https://github.com/user-attachments/assets/890f8b68-2b0f-414d-a2b0-3a663354e46c" />
<img width="1830" height="982" alt="image" src="https://github.com/user-attachments/assets/84510294-07f2-417d-bd31-066aa0bfbd18" />


## 🧗 Challenges Faced & How I Solved Them

> ✏️ *Edit this section so it matches your own experience.*

### 1. Designing the Redux store structure

**Challenge:** Deciding what belongs in the global store and how to split it, since three dashboards all depend on the same data.

**Solution:** I separated the state into focused slices – a **menu slice** (items, availability, prices) and an **order slice** (orders, their items and statuses). Each slice only handles its own responsibility, and the dashboards read from them using selectors.

### 2. Keeping all dashboards in sync

**Challenge:** When the manager marks an item as sold out, the waiter's menu must update at once. When a waiter sends an order, the chef must see it.

**Solution:** Since every dashboard reads from the same Redux store, there is a **single source of truth**. Dispatching one action updates every screen without any manual syncing.

### 3. Managing the order lifecycle

**Challenge:** An order moves through several stages (draft → new → preparing → ready → served), and also needs to move backwards.

**Solution:** I stored a `status` field on each order and wrote reducers for each transition, including "move back". This kept the logic in the reducers instead of scattered across components.

### 4. Search, sort and filter logic

**Challenge:** The menu manager, order dashboard and kitchen board all need searching and filtering, which led to repeated code.

**Solution:** I moved the filtering logic into **reusable custom hooks** (for example, a menu filters hook backed by URL search params) so the same logic is shared across dashboards.

### 5. Bulk actions and multiple selection

**Challenge:** Selecting many menu items and applying one action (sold out, available, delete) to all of them.

**Solution:** I tracked the selected item IDs and created reducers that accept **an array of IDs**, so a single dispatched action updates all selected items at once.

### 6. Avoiding unnecessary re-renders

**Challenge:** Components were re-rendering more than needed as the store grew.

**Solution:** I used **selectors** to subscribe each component to only the data it needs, and kept the state normalized and simple.

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git

# Go into the project folder
cd <your-repo>

# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## 📚 What I Learned

- Structuring a Redux Toolkit store with multiple slices
- Writing reducers, actions and selectors
- Sharing one state across multiple role-based dashboards
- Building reusable custom hooks for shared logic
- Handling complex UI workflows with predictable state

---

## 📝 Notes

- UI designs were generated by AI and are not the focus of this project.
- Authentication is only a simple role switcher and is **not secure**. Do not use it in production.
- This is a practice project for learning Redux state management.
