import React from "react";

type ButtonProps = {
    name: string;
};

const Button: React.FC<ButtonProps> = ({ name }) => {
  return (
    <button className="bg-blue-500 text-white p-2 w-full rounded">
      { name }
    </button>
  );
};

export default Button;