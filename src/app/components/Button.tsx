import React from "react";

type Props = {
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
  className?: string;
  children: React.ReactNode;
};

const variantStyles = {
  primary: "bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white",
  secondary: "bg-gray-300 hover:bg-gray-400 active:bg-gray-500 text-black",
};

export default function Button({
  onClick = () => {},
  disabled = false,
  variant = "primary",
  type = "button",
  className,
  children,
}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`font-bold py-2 px-4 rounded ${className} ${variantStyles[variant]}`}
    >
      {children}
    </button>
  );
}
