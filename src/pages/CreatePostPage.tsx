import React from 'react';
import Navbar from '../components/layout/Navbar';
import CreatePostForm from '../components/outfit/CreatePostForm';
import { Link } from '../components/ui/Link';
import { ChevronLeft } from 'lucide-react';

const CreatePostPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-black">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to feed
          </Link>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <CreatePostForm />
        </div>
      </div>
    </div>
  );
};

export default CreatePostPage;