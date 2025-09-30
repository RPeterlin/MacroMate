export function FeatureBadge({
  children,
  heading,
  svg,
}: {
  children: React.ReactNode;
  heading: string;
  svg: { filename: string; alt: string };
}) {
  return (
    <div className=" flex flex-col items-center my-20">
      <h3 className="bold text-[28px] text-primary">{heading}</h3>
      <img
        src={`/svgs/${svg.filename}.svg`}
        alt={svg.alt}
        className="w-20 h-20 text-text-dark my-8"
      />
      <p className="text-center">{children}</p>
    </div>
  );
}
