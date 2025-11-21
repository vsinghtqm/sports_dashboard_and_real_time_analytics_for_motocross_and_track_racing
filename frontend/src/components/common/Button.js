import clsx from "clsx";
import React from "react";

const Button = ({
  type = "button",
  className = "",
  onClick,
  label = "",
  disabled = false,
}) => {
  return (
    <button
      type={type}
      className={clsx(
        `inline-flex w-[150px] justify-center rounded-lg bg-[#515151] py-2 sm:px-3 sm:py-2 text-lg sm:text-sm font-semibold text-neutral-100 shadow-sm hover:bg-blue-500`,
        className
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default Button;
