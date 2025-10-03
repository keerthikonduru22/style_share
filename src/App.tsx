import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import PostDetailPage from './pages/PostDetailPage';
import CreatePostPage from './pages/CreatePostPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import { PostProvider } from './contexts/PostContext';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'profile' | 'post' | 'create' | 'login' | 'signup'>('home');

  // Simple client-side router
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'profile':
        return <ProfilePage />;
      case 'post':
        return <PostDetailPage />;
      case 'create':
        return <CreatePostPage />;
      case 'login':
        return <LoginPage />;
      case 'signup':
        return <SignUpPage />;
      default:
        return <HomePage />;
    }
  };

  // Override the Link component's onClick to handle navigation
  window.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const link = target.closest('a');
    
    if (link && link.getAttribute('href')) {
      const href = link.getAttribute('href') || '';
      
      if (href === '/') {
        e.preventDefault();
        setCurrentPage('home');
      } else if (href === '/profile' || href.startsWith('/profile/')) {
        e.preventDefault();
        setCurrentPage('profile');
      } else if (href === '/create') {
        e.preventDefault();
        setCurrentPage('create');
      } else if (href === '/login') {
        e.preventDefault();
        setCurrentPage('login');
      } else if (href === '/signup') {
        e.preventDefault();
        setCurrentPage('signup');
      } else if (href.startsWith('/post/')) {
        e.preventDefault();
        setCurrentPage('post');
      }
      // External links or other paths will navigate normally
    }
  }, true);

  return ( 
    <PostProvider>{  renderPage() }</PostProvider>
   
  );
}

export default App;