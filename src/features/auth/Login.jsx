import { useState } from "react";
import { users } from "../../data/data.js";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "./authSlice.js";

function Login() {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });
  const [loginError, setLoginError] = useState("");

  const dispatch = useDispatch();

  const navigate = useNavigate();

  // Login validation function
  function validateLoginData(data) {
    if (!data.username || !data.password) {
      setLoginError("Please fill in both fields.");
      return false;
    }

    const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{4,}$/;

    if (!passwordPattern.test(data.password)) {
      setLoginError(
        "Password must contain at least 4 characters, one letter and one number.",
      );
      return false;
    }

    return true;
  }

  // Login form submission handler
  function handleLoginForm(e) {
    e.preventDefault();

    if (!validateLoginData(loginData)) return;

    const loggedUser = users.find(
      (user) =>
        user.username === loginData.username &&
        user.password === loginData.password,
    );

    if (!loggedUser) {
      setLoginError("Username or password is incorrect.");
      return;
    }

    const roleRoutes = {
      waiter: "/order",
      chef: "/kitchen",
      manager: "/menu",
    };

    const destination = roleRoutes[loggedUser.role];

    /*
      This error message appears only when a user with a role that is not
      defined in the roleRoutes object tries to log in.
     */
    if (!destination) {
      setLoginError("Invalid user role.");
      return;
    }
    /*
      Mock authentication:
      credentials were checked against the local users list above.
     */
    dispatch(login(loggedUser));
    navigate(destination);
  }

  return (
    <section className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 p-6 text-slate-100">
      <div className="w-full max-w-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-2xl shadow-sm">
            ☕
          </div>
          <h1 className="text-2xl font-bold">Brew &amp; Co POS</h1>
          <p className="text-sm text-slate-300">Sign in to start your shift</p>
        </div>

        <form
          onSubmit={handleLoginForm}
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-amber-100"
        >
          <label className="mb-1 block text-sm font-medium text-stone-600">
            Name
          </label>
          <input
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
            type="text"
            placeholder="Enter your name"
            className="text-black mb-4 w-full rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
          />

          <label className="mb-1 block text-sm font-medium text-stone-600">
            Password
          </label>
          <input
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            type="password"
            placeholder="Enter your password"
            className="text-black w-full rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200"
          />

          {/* Show this only when the login fails */}
          {loginError && (
            <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
              {loginError}
            </p>
          )}

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-amber-500 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-amber-600"
          >
            Sign in
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-400">
          Waiter, kitchen and manager accounts are created by the café owner
        </p>
      </div>
    </section>
  );
}

export default Login;
