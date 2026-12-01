import KitchenBoard from "./KitchenBoard";
import MenuManager from "./MenuManager";
import OrderScreen from "./OrderScreen";

function App() {
  return (
    <div>
      <nav className="flex items-center gap-2 bg-stone-900 px-6 py-3 text-sm text-white">
        <span className="mr-4 font-bold">☕ Brew &amp; Co POS</span>
        <button className="rounded-lg bg-white/10 px-3 py-1.5">Orders</button>
        <button className="rounded-lg px-3 py-1.5 text-stone-300 hover:bg-white/10">
          Kitchen
        </button>
        <button className="rounded-lg px-3 py-1.5 text-stone-300 hover:bg-white/10">
          Menu
        </button>

        <div className="ml-auto flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-sm font-bold text-white">
              N
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium">Nimal</p>
              <p className="text-xs text-stone-400">Waiter</p>
            </div>
          </div>
          <button className="rounded-lg border border-white/20 px-3 py-1.5 text-stone-300 hover:bg-white/10 hover:text-white">
            Logout
          </button>
        </div>
      </nav>

      {/* All three are stacked for preview. Later, show one at a time. */}
      {/* <OrderScreen /> */}
      {/* <KitchenBoard /> */}
      <MenuManager />
    </div>
  );
}

export default App;
