import { NavbarVariants, NavLinkType } from "./types/navbarTypes";

export const navbarLinks: Record<NavbarVariants, NavLinkType[]> = {
  landingPage: [
    { text: "Home", href: "/" },
    { text: "Features", href: "/#features", trackActive: false },
    { text: "FAQ", href: "/faq" },
    { text: "Login", href: "/login" },
  ],
  public: [
    { text: "Home", href: "/" },
    { text: "Features", href: "/#features" },
    { text: "FAQ", href: "/faq" },
    { text: "Login", href: "/login" },
  ],
  private: [
    { text: "Meal Library", href: "/library" },
    { text: "Daily Tracking", href: "/tracking" },
    { text: "Progress Report", href: "/report" },
    { text: "Profile", href: "/profile" },
  ],
};
