import React from "react";

const Header = ({ updateSearchParams }) => {
  return (
    <div className="rounded-xl bg-white border border-neutral-300 shadow-sm p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Take an order
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Pick a table, then tap items to add them
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            onChange={(e) => updateSearchParams("itemSearch", e.target.value)}
            type="text"
            placeholder="Search menu..."
            className="w-full rounded-lg border border-neutral-300 bg-white px-10 py-2.5 text-sm placeholder-neutral-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition hover:border-neutral-400"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
