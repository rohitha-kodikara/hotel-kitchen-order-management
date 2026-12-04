import { useSelector } from "react-redux";
import Navbar from "./Navbar";

import { Navigate, Outlet } from "react-router-dom";

const Layout = () => {
  const loggedIn = useSelector((state) => state.auth.loggedIn);

  // Redirect unauthenticated users to the login page.
  // Reloading a route resets the login state, so users are redirected back to login.

  if (!loggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <div>
      <Navbar />
      <main className="">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
