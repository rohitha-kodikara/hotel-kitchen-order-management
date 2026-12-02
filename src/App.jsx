import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./ui/Layout";

import MenuDashboard from "./features/menu/MenuDashboard";
import KitchenDashboard from "./features/kitchen/KitchenDashboard";
import OrderDashboard from "./features/order/OrderDashboard";
import NotFound from "./ui/NotFound";
import Login from "./features/auth/Login";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route element={<Layout />}>
            <Route path="menu" element={<MenuDashboard />} />
            <Route path="kitchen" element={<KitchenDashboard />} />
            <Route path="order" element={<OrderDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
