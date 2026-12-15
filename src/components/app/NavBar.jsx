import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

const publicLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/login", label: "Login" },
  { to: "/register", label: "Register" },
];

const privateLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/notes", label: "My Notes" },
];

// NavLink tells us when a link matches the current page, so we can highlight it.
function linkClass({ isActive }) {
  return [
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-muted hover:text-foreground",
  ].join(" ");
}

export default function NavBar({ user, onSignOut }) {
  const [open, setOpen] = useState(false);
  const links = user ? privateLinks : publicLinks;

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="text-lg font-semibold tracking-tight">
          Campus Workspace
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user && (
            <>
              <span className="max-w-[16rem] truncate text-sm text-muted-foreground">
                {user.email}
              </span>
              <Button variant="outline" size="sm" onClick={onSignOut}>
                Sign out
              </Button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <Button
          variant="outline"
          size="sm"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </Button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <div id="mobile-menu" className="border-t md:hidden">
          <nav className="flex flex-col gap-1 p-3" aria-label="Mobile">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          {user && (
            <div className="flex items-center justify-between gap-3 border-t p-3">
              <span className="truncate text-sm text-muted-foreground">{user.email}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setOpen(false);
                  onSignOut();
                }}
              >
                Sign out
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}