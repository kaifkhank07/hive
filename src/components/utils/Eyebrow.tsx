interface EyebrowProps {
  text: string;
  className?: string;
}

const Eyebrow = ({ text, className }: EyebrowProps) => {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-widest text-[#8A5A00] sm:text-xs ${className ?? ""}`}
    >
      {text}
    </p>
  );
};

export default Eyebrow;
