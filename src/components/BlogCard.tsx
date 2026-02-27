import React from 'react';
import { removeBlog } from '../controllers/blogController';
import { Blog } from '../models/blogModel';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAppDispatch } from '@/store';

interface BlogCardProps {
  blog: Blog;
}

const BlogCard: React.FC<BlogCardProps> = ({ blog }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this blog?')) {
      dispatch(removeBlog(blog.id));
      router.push('/'); 
    }
  };

  return (
    <div className="border p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p>{blog.description.slice(0, 100)}...</p>
      <p>Category: {blog.category}</p>
      <div className='pt-4'>
        <Link href={`/blog/${blog.id}`}>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Read More</button>
        </Link>
        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded ml-2">Delete</button>
      </div>
    </div>
  );
};

export default BlogCard;