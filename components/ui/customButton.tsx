import type { ButtonHTMLAttributes } from "react";

// Saare button styles yahan, ek hi jagah
const buttonStyles = {
  primary: "min-h-14 rounded-field bg-brand px-8 font-extrabold text-white hover:bg-brand-dark",
  amber: "min-h-12 rounded-full bg-amber px-6 font-bold text-ink hover:brightness-95",
  outline: "min-h-14 rounded-field border-[1.5px] border-ink px-6 font-bold",
  danger: "min-h-11 rounded-full bg-danger px-5 text-sm font-bold text-white",
};

// classType na do to sirf className lagegi (custom look wale buttons ke liye)
interface CustomButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  classType?: keyof typeof buttonStyles;
  loading?: boolean;
  loadingText?: string;
}

const CustomButton = (props: CustomButtonProps) => {
  const {
    type = "button",
    classType,
    className = "",
    loading,
    loadingText,
    disabled,
    children,
    ...rest
  } = props;

  const variant = classType ? buttonStyles[classType] : "";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`cursor-pointer transition disabled:cursor-not-allowed disabled:opacity-60 ${variant} ${className}`}
      {...rest}
    >
      {loading && loadingText ? loadingText : children}
    </button>
  );
};

export default CustomButton;
