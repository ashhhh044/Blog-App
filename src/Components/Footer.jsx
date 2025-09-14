import React from "react";

function Footer() {
  const date = new Date().getFullYear();
  return (
    <footer className="bg-[var(--color-card-bg)] border-t border-[var(--color-border)] mt-10 py-6 rounded-2xl">
      <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
        <p className="text-[var(--color-title)] text-lg font-semibold">
          &copy; {date} Blog App
        </p>
        <div className="text-[var(--color-text-sec)] text-sm">
          Crafted by <span className="font-bold text-[var(--color-accent)]">aasthaas04</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;