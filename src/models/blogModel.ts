export interface Blog {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[]; 
  coverImage?: string; 
  status: 'Draft' | 'Published';
  publishedDate?: Date; 
}