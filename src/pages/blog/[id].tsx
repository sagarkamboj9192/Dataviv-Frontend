import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useRouter } from 'next/router';
import { removeBlog } from '../../controllers/blogController';
import Link from 'next/link';
import ToastContainer from '../../components/ToastContainer';
import { useAppDispatch } from '@/store';
import Image from 'next/image'; 

const BlogDetailsPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useAppDispatch();
  const blog = useSelector((state: RootState) => state.blogs.blogs.find((b) => b.id === id));

  if (!blog) return <p>Blog not found.</p>;

  const handleDelete = () => {
    if (confirm('Are you sure?')) {
      dispatch(removeBlog(blog.id));
      router.push('/');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p>{blog.description}</p>
      <p>Category: {blog.category}</p>
      <p>Tags: {blog.tags.join(', ')}</p>
      {blog.coverImage && (
        <div className="my-4 relative w-full h-64">  
            <Image
            src={blog.coverImage}
            alt={`Cover image for ${blog.title}`}
            fill
            className="object-cover rounded-lg"
            priority={true}                     
            sizes="(max-width: 768px) 100vw, 80vw"  
            placeholder="blur"                  
            // blurDataURL={blog.coverImage}   
            />
        </div>
        )}
      <p>Status: {blog.status}</p>
      {blog.publishedDate && <p>Published: {blog.publishedDate.toDateString()}</p>}
      <div></div>
      <Link href="/">
        <button className="bg-gray-500 text-white px-4 py-2 rounded mr-2">Back to Home</button>
      </Link>
      <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">Delete Blog</button>
      <ToastContainer />
    </div>
  );
};

export default BlogDetailsPage;