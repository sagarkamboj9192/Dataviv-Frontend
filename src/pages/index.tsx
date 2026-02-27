import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import BlogCard from '../components/BlogCard';
import Link from 'next/link';
import ToastContainer from '../components/ToastContainer';
import { motion } from 'framer-motion';   
import Layout from '@/components/Layout';

const HomePage: React.FC = () => {
  const blogs = useSelector((state: RootState) => state.blogs.blogs);

  return (
    <Layout title="Blog Dashboard">
      <div className="space-y-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Overview</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            You have <span className="font-medium text-indigo-600 dark:text-indigo-400">{blogs.length}</span> blog posts
          </p>
        </div>

        <div className="bg-white dark:bg-red-900 p-8 text-3xl">
          If you see RED background in dark mode → Tailwind dark: works
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {blogs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center border border-gray-200 dark:border-gray-700">
              <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No posts yet</h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Start creating your first blog post to see it appear here.
              </p>
              <Link
                href="/create"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                Create Your First Post
              </Link>
            </div>
          )}
        </motion.div>
      </div>

      <ToastContainer />
    </Layout>
  );
};

export default HomePage;