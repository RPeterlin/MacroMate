export function TestimonialBadge({
  testimonial,
}: {
  testimonial: {
    userId: number;
    name: string;
    text: string;
    title: string;
    imageFile: string;
  };
}) {
  return (
    <div className="bg-[#1C1C1C] w-80 h-[384px] rounded-[26px] flex flex-col justify-between items-center relative">
      {/* Quotation marks sitting on top */}
      <img
        src="svgs/quoteMark.svg"
        alt="Quotation mark"
        className="w-10 h-10 text-text-dark absolute top-6 left-4"
      />
      <img
        src="svgs/quoteMark.svg"
        alt="Quotation mark"
        className="w-10 h-10 text-text-dark absolute bottom-26 right-4 rotate-180"
      />
      {/* Content */}
      <div className="relative flex justify-center items-center w-19 h-19 -mt-10 mb-5">
        {/* Half-border at the bottom of the image */}
        <div
          className="absolute bottom-0 left-0 w-full h-1/2 bg-primary rounded-b-full"
          style={{ zIndex: 0 }}
        ></div>

        <img
          src={`images/${testimonial.imageFile}`}
          alt={`${testimonial.name}'s testimonial`}
          className="h-18 w-18 rounded-full relative z-10"
        />
      </div>
      <p className="italic px-[50px] pb-10 pt-2 text-center">
        {testimonial.text}
      </p>
      <p className="text-lg text-[#FFF8E180]">{testimonial.name}</p>
      <p className="text-sm text-[#FFF8E160] pb-10">{testimonial.title}</p>
    </div>
  );
}
