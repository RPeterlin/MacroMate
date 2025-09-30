"use client";

import { useState } from "react";
import { FaqType } from "../lib/types/faqType";
import RightArrow from "../public/rightArrow.svg"; // adjust path

export function FaqItem({ faq }: { faq: FaqType }) {
  const [open, setOpen] = useState(false);
  const handleToggle = () => setOpen((prev) => !prev);

  return (
    <div
      className="mb-4 p-6 rounded-lg bg-[#1C1C1C] hover:bg-[#282828] transition-colors"
      style={{ backgroundColor: open ? "#282828" : "" }}
    >
      <div
        className="flex items-center justify-between cursor-pointer font-bold text-lg"
        onClick={handleToggle}
      >
        {faq.question}
        <img
          src="/svgs/rightArrow.svg"
          alt="Right arrow"
          className={`transition-transform duration-300 ${
            open ? "rotate-90" : "rotate-0"
          }`}
        />
      </div>
      {open && <div className="mt-3 mr-7">{faq.answer}</div>}
    </div>
  );
}
