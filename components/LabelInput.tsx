export default function LabelInput({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: "text" | "email" | "password";
}) {
  return (
    <div className="mb-8">
      <label htmlFor={name} className="text-base font-bold">
        {label}
      </label>
      <input
        type={type}
        name={name}
        className="w-full border-b-2 border-b-[#EAEAEA70] pb-2 pt-4 placeholder:text-base focus:border-b-primary 
        focus:outline-none focus:ring-0 caret-primary"
      />
    </div>
  );
}
