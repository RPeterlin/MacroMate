export const navbarVariants = {
  landingPage: `${(7 / 12) * 100}%`,
  public: "100%",
  private: "100%",
} as const;

export type NavbarVariants = keyof typeof navbarVariants;

export type NavLinkType = {
  text: string;
  href: string;
  trackActive?: boolean;
};

export type ButtonVariants = "base" | "hollow";
