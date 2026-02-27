import { v4 as uuidv4 } from 'uuid';
import { AppDispatch } from '../store';
import { addBlog, deleteBlog } from '../models/blogSlice';
import { Blog } from '../models/blogModel';
import { toastSuccess, toastError } from './toastHandler';

export const createBlog = (blogData: Omit<Blog, 'id'>) => (dispatch: AppDispatch) => {
  try {
    const newBlog: Blog = { ...blogData, id: uuidv4() };
    dispatch(addBlog(newBlog));
    toastSuccess('Blog created successfully!');
  } catch {
    toastError('Error creating blog.');
  }
};

export const removeBlog = (id: string) => (dispatch: AppDispatch) => {
  try {
    dispatch(deleteBlog(id));
    toastSuccess('Blog deleted successfully!');
  } catch  {
    toastError('Error deleting blog.');
  }
};