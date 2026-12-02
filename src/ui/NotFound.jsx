import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-stone-50 p-6 text-slate-800">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg shadow-stone-200/70 ring-1 ring-stone-200">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
          ☕
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          Sorry, we couldn’t find the page you’re looking for. It may have moved
          or the address might be incorrect.
        </p>
        <Link
          to="/menu"
          className="mt-6 inline-flex rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2"
        >
          Back to menu
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
