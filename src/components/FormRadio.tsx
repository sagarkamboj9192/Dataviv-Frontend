import React from 'react';

interface FormRadioProps {
  label: string;
  value: string;
  onChange: (value: 'Draft' | 'Published') => void;
  options: { label: string; value: 'Draft' | 'Published' }[];
  error?: string;
}

const FormRadio: React.FC<FormRadioProps> = ({ label, value, onChange, options, error }) => {
  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      {options.map((opt) => (
        <label key={opt.value} className="mr-4">
          <input
            type="radio"
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
          {opt.label}
        </label>
      ))}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default FormRadio;