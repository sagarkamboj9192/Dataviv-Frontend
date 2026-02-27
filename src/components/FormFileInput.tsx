import React, { useState } from 'react';
import Image from 'next/image';  

interface FormFileInputProps {
  label: string;
  onChange: (file: string | undefined) => void; // Base64
  error?: string;
}

const FormFileInput: React.FC<FormFileInputProps> = ({ label, onChange, error }) => {
  const [preview, setPreview] = useState<string | undefined>();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && ['image/jpeg', 'image/png'].includes(file.type)) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPreview(base64);
        onChange(base64);
      };
      reader.readAsDataURL(file);
    } else {
      onChange(undefined);
      setPreview(undefined);
    }
  };

  return (
    <div className="mb-4">
      <label className="block mb-1">{label}</label>
      <input type="file" accept="image/*" onChange={handleFile} className="border p-2 w-full" />
      {preview && (
        <div className="mt-2 relative w-32 h-32 rounded-md overflow-hidden border border-gray-300 shadow-sm">
            <Image
            src={preview}
            alt="Cover image preview"
            fill
            className="object-cover"
            sizes="128px"                       
            placeholder="blur"                  
            blurDataURL={preview}              
            />
        </div>
        )}
      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default FormFileInput;