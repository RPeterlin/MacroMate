import React from "react";
import Navbar from "../Navbar";

export default function Footer() {
  // TODO: get the variant from the auth state and update the template
  const variant = null;

  return (
    <footer className="bg-[#1C1C1C]">
      <div className="relative h-24">
        <div className="absolute left-0 right-0 bottom-0 h-px bg-divider z-10"></div>
        <Navbar variant="public" />
      </div>
      <div className="flex flex-col items-center justify-center h-24">
        <p className="mb-2">
          Term of Service <span style={{ margin: "0 0.5em" }}>·</span> Privacy
          Policy
        </p>
        <p>Copyright @ MacroMate.com 2025</p>
      </div>
    </footer>
  );
}
