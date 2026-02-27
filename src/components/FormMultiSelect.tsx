import React, { useState } from 'react';

interface FormMultiSelectProps {
  label: string;
  value: string[];
  onChange: (tags: string[]) => void;
}

const FormMultiSelect: React.FC<FormMultiSelectProps> = ({ label, value, onChange }) => {
  const [input, setInput] = useState('');

  const addTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input && !value.includes(input)) {
      onChange([...value, input]);
      setInput('');
    }
  };

  const removeTag = (tag: string) => {
    onChange(value.filter((t) => t !== tag));
  };

  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={addTag}
        className="border p-2 w-full"
        placeholder="Type tag and press Enter"
      />
      <div className="flex flex-wrap mt-2">
        {value.map((tag) => (
          <span key={tag} className="bg-gray-200 px-2 py-1 mr-2 rounded">
            {tag} <button onClick={() => removeTag(tag)} className="ml-1 text-red-500">x</button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default FormMultiSelect;