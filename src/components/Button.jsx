import React from "react";

const Button = ({ title, onClick, disabled = false, type = "button" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg shadow 
        transition-colors duration-200 font-medium
        ${disabled ? "opacity-50 cursor-not-allowed hover:bg-blue-600" : ""}
      `}
    >
      {title}
    </button>
  );
};

export default Button;