import React from 'react';

interface FormInputProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  type?: 'text' | 'textarea';
  minLength: number;
  required: boolean;
}

const FormInput: React.FC<FormInputProps> = ({ label, value, onChange, error, type = 'text', minLength, required }) => {
  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      {type === 'textarea' ? (
        <textarea
          value={value}
          onChange={onChange}
          className="border p-2 w-full"
          minLength={minLength}
          required={required}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          className="border p-2 w-full"
          minLength={minLength}
          required={required}
        />
      )}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default FormInput;