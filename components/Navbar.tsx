import Link from "next/link";
import NavLink from "./NavLink";
import { navbarLinks } from "../lib/navbarLinks";
import { NavbarVariants, navbarVariants } from "../lib/types/navbarTypes";

export default function Navbar({ variant }: { variant: NavbarVariants }) {
  const width = navbarVariants[variant];
  const linksToRender = navbarLinks[variant];

  return (
    <header className="absolute left-1/2 transform -translate-x-1/2 z-50 max-w-300 w-full">
      <nav
        className="flex justify-between items-center h-24"
        style={{ width: width }}
      >
        <div>
          <Link href={"/"}>
            <span className="text-primary-logo-red text-2xl">Macro</span>
            <span className="text-primary text-2xl">Mate</span>
          </Link>
        </div>
        <ul className="flex justify-between gap-14 text-white text-base">
          {linksToRender.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </ul>
      </nav>
    </header>
  );
}
