"use client";

import Link from "next/link";
import { useState } from "react";
import UserMenu from "./UserMenu";

type NavItem = {
  label: string;
  href: string;
  icon: string;
};

const mainNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Generator", href: "/generator", icon: "✨" },
  { label: "History", href: "/history", icon: "⏱️" },
  { label: "Gallery", href: "/gallery", icon: "🎨" },
];

const browseNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works", icon: "🧭" },
  { label: "Pricing", href: "/pricing", icon: "💰" },
  { label: "FAQ", href: "/faq", icon: "❓" },
  { label: "Contact", href: "/contact", icon: "✉️" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const renderNav = (items: NavItem[]) =>
    items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={close}
        className="group flex items-center gap-3 rounded-[4px] px-4 py-3 text-sm font-medium text-graphite transition-all duration-300 hover:bg-light-ash hover:text-carbon-dark"
      >
        <span className="text-xl transition-all duration-300">
          {item.icon}
        </span>
        <span className="text-[14px]">{item.label}</span>
      </Link>
    ));

  return (
    <>
      {/* Backdrop mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={close}
        />
      )}

      {/* Hamburger (mobile uniquement) */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-[4px] border border-pale-silver bg-white text-carbon-dark text-xl transition-all duration-300 hover:bg-light-ash lg:hidden"
      >
        ☰
      </button>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-pale-silver bg-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-cloud-gray px-6">
          <Link href="/" onClick={close} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[4px] bg-electric-blue">
              <span className="text-sm font-bold text-white">IT</span>
            </div>
            <span className="text-lg font-medium tracking-widest text-carbon-dark uppercase">
              IMAGETEXT
            </span>
          </Link>
          <button
            onClick={close}
            aria-label="Close navigation"
            className="text-pewter transition-all duration-300 hover:text-carbon-dark lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <p className="px-4 pb-2 pt-2 text-xs font-medium uppercase tracking-widest text-pewter">
            Menu
          </p>
          {renderNav(mainNav)}
          <p className="px-4 pb-2 pt-6 text-xs font-medium uppercase tracking-widest text-pewter">
            Discover
          </p>
          {renderNav(browseNav)}
        </nav>

        {/* Auth */}
        <UserMenu />
      </aside>
    </>
  );
}
