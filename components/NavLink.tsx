"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLinkType } from "../lib/types/navbarTypes";

export default function NavLink({
  text,
  href,
  trackActive = true,
}: NavLinkType) {
  const pathname = usePathname();

  return (
    <li className="relative transition hover:text-primary">
      {trackActive && pathname === href && (
        <div className="absolute -left-0 right-1/2 -bottom-1/10 bg-primary h-0.5 z-10"></div>
      )}
      <Link href={href}>{text}</Link>
    </li>
  );
}
