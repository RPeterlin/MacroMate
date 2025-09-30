import { FaqItem } from "../../../components/FaqItem";
import { faqs } from "../../../lib/data/faqData";

export default function FaqPage() {
  return (
    <section className="flex items-center justify-center bg-linear-to-tr from-[#2D1400] to-[#040303]">
      <div className="flex flex-col w-200 my-60">
        {faqs.map((faq) => (
          <FaqItem faq={faq} key={faq.faqId} />
        ))}
      </div>
    </section>
  );
}
