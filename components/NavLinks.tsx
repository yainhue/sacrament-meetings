"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinksProps {
  role: string | undefined;
}

export default function NavLinks({ role }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="flex gap-6">
      <Link
        href="/"
        className={pathname === "/" ? "active" : ""}
        aria-current={pathname === "/" ? "page" : undefined}
      >
        Home
      </Link>
      <Link
        href="/meetings"
        className={pathname === "/meetings" ? "active" : ""}
        aria-current={pathname === "/meetings" ? "page" : undefined}
      >
        Meetings
      </Link>
      <Link
        href="/meetings/current"
        className={pathname === "/meeting/current" ? "active" : ""}
        aria-current={pathname === "/meeting/current" ? "page" : undefined}
      >
        Current Meeting
      </Link>
      {role == "admin" ? (
        <Link
          href="/dashboard"
          className={pathname === "/dashboard" ? "active" : ""}
          aria-current={pathname === "/dashboard" ? "page" : undefined}
        >
          Dashboard
        </Link>
      ) : (
        <></>
      )}
      {role ? (
        <Link
          href="/signout"
          className={pathname === "/signout" ? "active" : ""}
          aria-current={pathname === "/signout" ? "page" : undefined}
        >
          Sign out
        </Link>
      ) : (
        <>
          <Link
            href="/login"
            className={pathname === "/login" ? "active" : ""}
            aria-current={pathname === "/login" ? "page" : undefined}
          >
            Login
          </Link>
        </>
      )}
    </nav>
  );
}
