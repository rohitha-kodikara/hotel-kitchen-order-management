import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { useSelector } from "react-redux";
import { SquareArrowRightExit } from "lucide-react";

const Navbar = () => {
  const dispatch = useDispatch();
  const loggedInUser = useSelector((state) => state.auth.user);

  return (
    <nav className="flex items-center gap-2 bg-stone-900 px-6 py-3 text-sm text-white">
      <span className="mr-4 font-bold">☕ Brew &amp; Co POS</span>
      {loggedInUser?.role === "manager" && (
        <span className="rounded-lg px-3 py-1.5 text-stone-300 hover:bg-white/10">
          Menu
        </span>
      )}
      {loggedInUser?.role === "chef" && (
        <span className="rounded-lg px-3 py-1.5 text-stone-300 hover:bg-white/10">
          Kitchen
        </span>
      )}
      {loggedInUser?.role === "waiter" && (
        <span className="rounded-lg px-3 py-1.5 text-stone-300 hover:bg-white/10">
          Orders
        </span>
      )}

      <div className="ml-auto flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-400 text-sm font-bold text-white">
            N
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium">{loggedInUser?.username}</p>
            <p className="text-xs text-stone-400">{loggedInUser?.role}</p>
          </div>
        </div>
        <Link
          to="/"
          onClick={() => dispatch(logout())}
          className="inline-flex items-center space-x-4  bg-amber-400 rounded-lg border border-white/20 px-4 py-1.5 text-black hover:bg-white/10 hover:text-white "
        >
          Logout <SquareArrowRightExit size={18} />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
