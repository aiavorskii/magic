import React from "react";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Field: React.FC<FieldProps> = ({ label, name, type, onChange }) => {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-gray-700 text-sm font-bold mb-2"
      >
        {label}
      </label>
      <input
        type={type ? type : "text"}
        id={name}
        className="border-solid border border-gray-300 p-2 w-full rounded"
        onChange={onChange}
      />
    </div>
  );
};

export default Field;
