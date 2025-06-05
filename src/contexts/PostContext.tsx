// contexts/PostContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AffiliateLink, Brand } from '../types';

type Post = {
  id: string;
  image: string;
  description: string;
  brands: Brand[];
  affiliateLinks: AffiliateLink[];
};

type PostContextType = {
  posts: Post[];
  addPost: (post: Post) => void;
};

const PostContext = createContext<PostContextType | undefined>(undefined);

export const usePostContext = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePostContext must be used within a PostProvider');
  }
  return context;
};

export const PostProvider = ({ children }: { children: ReactNode }) => {
  const [posts, setPosts] = useState<Post[]>([]);

  const addPost = (post: Post) => {
    setPosts((prev) => [...prev, post]);
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
};
