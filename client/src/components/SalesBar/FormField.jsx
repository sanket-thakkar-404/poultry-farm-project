// components/FormField.jsx
import React from 'react';

const FormField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  required = false,
  min,
  step,
  placeholder,
  readOnly = false,
  options = [],
  spanText,
}) => {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label} {required && <span className="text-red-500">{spanText}</span>}
      </label>

      {type === 'select' ? (
        <select
          id={name}
          name={name}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none"
          onChange={onChange}
          value={value}
        >
          <option value=""  > --- Select --- </option> 
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          required={required}
          min={min}
          step={step}
          readOnly={readOnly}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-4 py-2 border border-gray-300 rounded-md ${
            readOnly ? 'bg-gray-50' : ''
          } focus:outline-none`}
        />
      )}
    </div>
  );
};

export default FormField;