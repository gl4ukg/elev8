interface Props {
  open: boolean;
};

export default function Hamburger({ open }: Props) {
  const base = "absolute h-[2px] w-5 bg-[#006EEF] transition-all duration-200";

  return (
    <>
      <span
        className={`${base} ${
          open ? "translate-y-0 rotate-45" : "-translate-y-2 rotate-0"
        }`}
      />
      <span className={`${base} ${open ? "opacity-0" : "opacity-100"}`} />
      <span
        className={`${base} ${
          open ? "translate-y-0 -rotate-45" : "translate-y-2 rotate-0"
        }`}
      />
    </>
  );
}
