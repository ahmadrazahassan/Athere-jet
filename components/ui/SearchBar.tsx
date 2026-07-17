"use client";

import { Search } from "lucide-react";

/** White rounded search bar with a black square search button. */
export function SearchBar() {
  return (
    <form
      role="search"
      className="flex w-full max-w-sm items-center gap-2 rounded-[14px] bg-surface/95 p-2 shadow-lg backdrop-blur lg:w-auto"
      onSubmit={(e) => e.preventDefault()}
    >
      <label htmlFor="hero-search" className="sr-only">
        Search aircraft
      </label>
      <input
        id="hero-search"
        type="search"
        placeholder="Search aircraft…"
        className="min-w-0 flex-1 bg-transparent px-3 py-2 t-body text-ink placeholder:text-muted-2 focus:outline-none lg:w-56"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-ink text-on-dark transition-transform duration-200 hover:scale-[1.03]"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
