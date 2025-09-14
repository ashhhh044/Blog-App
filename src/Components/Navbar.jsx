import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="bg-[var(--color-card-bg)] border-b border-[var(--color-border)] py-4 mb-8 shadow-sm rounded-2xl">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
        <Link to="/" className="text-2xl font-extrabold text-[var(--color-title)] tracking-tight">
          BlogApp
        </Link>
        <div className="flex gap-6">
          <Link
            to="/"
            className={`font-semibold text-lg ${
              location.pathname === "/" ? "text-[var(--color-text)]" : "text-[var(--color-text-sec)]"
            } hover:text-[var(--color-accent)] transition`}
          >
            Home
          </Link>
          <Link
            to="/create-blog"
            className={`font-semibold text-lg ${
              location.pathname === "/create-blog" ? "text-[var(--color-accent)]" : "text-[var(--color-text-sec)]"
            } hover:text-[var(--color-accent)] transition`}
          >
            Create
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;