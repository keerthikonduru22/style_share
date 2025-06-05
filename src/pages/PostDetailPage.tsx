import React from 'react';
import Navbar from '../components/layout/Navbar';
import PostDetail from '../components/outfit/PostDetail';
import { getPostById, getCommentsForPost } from '../data/mockData';
import { Link } from '../components/ui/Link';
import { ChevronLeft } from 'lucide-react';

const PostDetailPage: React.FC = () => {
  // In a real app, we'd get the post ID from URL params
  const postId = '1';
  const post = getPostById(postId);
  const comments = getCommentsForPost(postId);
  
  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 py-6 text-center">
          <h2 className="text-xl font-bold mb-4">Post not found</h2>
          <Link to="/" className="text-blue-500 hover:underline">
            Return to home
          </Link>
        </div>
      </div>
    );
  }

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
        
        <PostDetail post={post} comments={comments} />
        
        {/* Related Outfits */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4">More from {post.user?.name}</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Related Outfit 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Related outfit" 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                    Adidas
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-500 truncate">Casual summer look with lightweight fabric</p>
              </div>
            </div>
            
            {/* Related Outfit 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Related outfit" 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                    Nike
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-500 truncate">Weekend brunch outfit with comfortable sneakers</p>
              </div>
            </div>
            
            {/* Related Outfit 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/2887766/pexels-photo-2887766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Related outfit" 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                    Zara
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-500 truncate">Evening outfit for dinner in the city</p>
              </div>
            </div>
            
            {/* Related Outfit 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100">
              <div className="relative">
                <img 
                  src="https://images.pexels.com/photos/9775939/pexels-photo-9775939.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                  alt="Related outfit" 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-2 left-2">
                  <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                    Levi's
                  </span>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-gray-500 truncate">Casual spring look with denim jacket</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetailPage;