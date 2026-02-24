interface ButtonProps {
  children: React.ReactNode;
  variant?: "outline" | "solid";
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  className,
  onClick,
  variant = "outline",
}: ButtonProps) {
  return (
    <button className={`${variants.variant[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}

const variants = {
  variant: {
    outline: "px-6 py-2 border border-primary text-primary rounded-md hover:bg-primary hover:text-white transition-all cursor-pointer",
    solid: "px-6 py-2 border bg-primary text-white rounded-md hover:opacity-70 transition-all cursor-pointer",
  },
};
