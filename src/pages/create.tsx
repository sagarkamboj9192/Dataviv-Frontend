// src/pages/create.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useAppDispatch } from '../store';
import { createBlog } from '../controllers/blogController';
import { Blog } from '../models/blogModel';
import FormInput from '../components/FormInput';
import FormSelect from '../components/FormSelect';
import FormMultiSelect from '../components/FormMultiSelect';
import FormFileInput from '../components/FormFileInput';
import FormRadio from '../components/FormRadio';
import DatePicker from 'react-datepicker';
import { toastError } from '../controllers/toastHandler';
import ToastContainer from '../components/ToastContainer';
import Layout from '@/components/Layout';

const categories = ['Tech', 'Lifestyle', 'Health', 'Travel', 'Food', 'Education'];

const CreateBlogPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [formData, setFormData] = useState<Omit<Blog, 'id'>>({
    title: '',
    description: '',
    category: '',
    tags: [],
    coverImage: undefined,
    status: 'Draft',
  });

  const [publishedDate, setPublishedDate] = useState<Date | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof Omit<Blog, 'id'> | 'publishedDate', string>>>({});
  const [fileError, setFileError] = useState<string | undefined>(undefined);

  const handleChange = (field: keyof Omit<Blog, 'id'>) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [field]: e.target.value });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleTagsChange = (tags: string[]) => {
    setFormData({ ...formData, tags });
  };

  const handleStatusChange = (status: 'Draft' | 'Published') => {
    setFormData({ ...formData, status });
    if (status === 'Draft' && errors.publishedDate) {
      setErrors((prev) => ({ ...prev, publishedDate: undefined }));
    }
  };

  const handleFileChange = (base64: string | undefined) => {
    setFormData({ ...formData, coverImage: base64 });
    setFileError(undefined); 
  };

  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.title?.trim() || formData.title.trim().length < 5) {
      newErrors.title = 'Title is required and must be at least 5 characters.';
    }
    if (!formData.description?.trim() || formData.description.trim().length < 10) {
      newErrors.description = 'Description is required and must be at least 10 characters.';
    }
    if (!formData.category) {
      newErrors.category = 'Category is required.';
    }
    if (formData.status === 'Published' && !publishedDate) {
      newErrors.publishedDate = 'Published date is required when status is Published.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      toastError('Please fix the errors in the form.');
      return false;
    }

    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validate()) {
      const dataToSubmit: Omit<Blog, 'id'> = {
        ...formData,
        publishedDate: formData.status === 'Published' && publishedDate ? publishedDate : undefined,
      };

      dispatch(createBlog(dataToSubmit));
      router.push('/');
    }
  };

  return (
    <Layout title="Create New Blog Post">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 md:p-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">New Blog Post</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                <FormInput
                label="Title"
                value={formData.title}
                onChange={handleChange('title')}
                error={errors.title}
                minLength={5}
                required
                />

                <FormInput
                label="Description"
                value={formData.description}
                onChange={handleChange('description')}
                error={errors.description}
                type="textarea"
                minLength={10}
                required
                />

                <FormSelect
                label="Category"
                value={formData.category}
                onChange={handleChange('category')}
                options={categories}
                error={errors.category}
                required
                />

                <FormMultiSelect
                label="Tags"
                value={formData.tags}
                onChange={handleTagsChange}
                />

                <FormFileInput
                label="Cover Image (optional)"
                onChange={handleFileChange}
                error={fileError}
                />

                <FormRadio
                label="Publication Status"
                value={formData.status}
                onChange={handleStatusChange}
                options={[
                    { label: 'Draft (save as draft)', value: 'Draft' },
                    { label: 'Published (ready to share)', value: 'Published' },
                ]}
                error={errors.status}
                />

                {formData.status === 'Published' && (
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                    Published Date *
                    </label>
                    <DatePicker
                    selected={publishedDate}
                    onChange={(date: Date | null) => {
                        setPublishedDate(date);
                        if (date && errors.publishedDate) {
                        setErrors((prev) => ({ ...prev, publishedDate: undefined }));
                        }
                    }}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select publication date"
                    maxDate={new Date()} 
                    showPopperArrow={false}
                    />
                    {errors.publishedDate && (
                    <p className="mt-1 text-sm text-red-600">{errors.publishedDate}</p>
                    )}
                </div>
                )}

                <div className="pt-4">
                <button
                    type="submit"
                    className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                    Create Blog Post
                </button>
                </div>
            </form>
        </div>
        <ToastContainer />
    </Layout>
  );
};

export default CreateBlogPage;