import React, { ChangeEvent, KeyboardEvent } from "react";

type Props = {
  onChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  onKeyUp?: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  id?: string;
  value?: string;
  label: string;
  disabled?: boolean;
  className?: string;
  placeholder?: string;
};

export default function Textarea({
  onChange,
  onKeyUp = () => {},
  id,
  value,
  label,
  disabled = false,
  className,
  placeholder,
}: Props) {
  return (
    <div className={`flex flex-col${className ? " " + className : ""}`}>
      <label
        htmlFor={id}
        className="block text-md font-bold text-black uppercase"
      >
        {label}
      </label>
      <textarea
        id={id}
        disabled={disabled}
        placeholder={placeholder}
        className={`mt-1 block w-full h-full border-2 bg-gray-100 resize-none rounded-md shadow-sm py-2 px-3 border-gray-300 text-base text-black focus:outline-none focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 ease-in-out transform${
          disabled ? " cursor-not-allowed" : ""
        }`}
        onChange={onChange}
        onKeyUp={onKeyUp}
        value={value}
      ></textarea>
    </div>
  );
}
