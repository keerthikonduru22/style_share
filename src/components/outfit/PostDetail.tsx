import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, ShoppingBag, Send } from 'lucide-react';
import { OutfitPost, Comment } from '../../types';
import { Link } from '../ui/Link';
import Button from '../ui/Button';
import { formatDistanceToNow } from '../../utils/dateUtils';

interface PostDetailProps {
  post: OutfitPost;
  comments: Comment[];
}

const PostDetail: React.FC<PostDetailProps> = ({ post, comments }) => {
  const [isLiked, setIsLiked] = useState(post.liked);
  const [isSaved, setIsSaved] = useState(post.saved);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showProducts, setShowProducts] = useState(true);
  const [commentInput, setCommentInput] = useState('');
  
  const handleLike = () => {
    if (isLiked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput.trim()) {
      try {
        const user = JSON.parse(localStorage.getItem('user') || '{}');
        const res = await fetch(`http://localhost:4000/api/posts/${post._id}/comments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: user._id,
            text: commentInput
          })
        });
        if (res.ok) {
          setCommentInput('');
        } else {
          alert('Failed to add comment');
        }
      } catch {
        alert('Server error');
      }
    }
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 transition-all duration-300 mb-6">
      <div className="flex flex-col md:flex-row">
        {/* Left side - Image */}
        <div className="md:w-2/3">
          <div className="relative">
            <img 
              src={post.image} 
              alt="Outfit post" 
              className="w-full h-full object-cover"
            />
            
            {/* Brand Tags */}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2">
              {post.brands.map(brand => (
                <Link 
                  key={brand.id} 
                  to={`/brand/${brand.id}`}
                  className="bg-black bg-opacity-70 text-white text-xs font-medium px-2 py-1 rounded-full hover:bg-opacity-90 transition"
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Right side - Details & Comments */}
        <div className="md:w-1/3 flex flex-col border-l border-gray-100">
          {/* Post Header */}
          <div className="p-4 flex items-center justify-between border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <img 
                src={post.user?.avatar} 
                alt={post.user?.name} 
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <Link to={`/profile/${post.user?.id}`} className="font-medium text-gray-900 hover:underline">
                  {post.user?.name}
                </Link>
                <p className="text-xs text-gray-500">@{post.user?.username}</p>
              </div>
            </div>
          </div>
          
          {/* Comments Section */}
          <div className="flex-grow overflow-y-auto p-4 space-y-4">
            {/* Post description */}
            <div className="flex space-x-3">
              <img 
                src={post.user?.avatar} 
                alt={post.user?.name} 
                className="h-8 w-8 rounded-full object-cover flex-shrink-0"
              />
              <div>
                <div className="flex items-center space-x-1">
                  <span className="font-medium text-sm">{post.user?.username}</span>
                  <span className="text-sm text-gray-600">{post.description}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(post.timestamp))}
                </p>
              </div>
            </div>
            
            {/* Comments */}
            {comments.map(comment => (
              <div key={comment.id} className="flex space-x-3">
                <img 
                  src={comment.user.avatar} 
                  alt={comment.user.name} 
                  className="h-8 w-8 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium text-sm">{comment.user.username}</span>
                    <span className="text-sm text-gray-600">{comment.content}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(comment.timestamp))}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Post Actions */}
          <div className="px-4 py-2 flex items-center justify-between border-t border-gray-100">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleLike}
                className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{likesCount}</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-500 hover:text-gray-700">
                <MessageCircle className="h-5 w-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="text-gray-500 hover:text-gray-700">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
            <div>
              <button 
                onClick={handleSave}
                className={`${isSaved ? 'text-blue-500' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
          
          {/* Shop the Look Section */}
          <div className="p-4 border-t border-gray-100">
            <button 
              onClick={() => setShowProducts(!showProducts)}
              className="flex items-center space-x-2 text-sm font-medium text-gray-900 hover:text-gray-700 mb-3"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{showProducts ? 'Hide products' : 'Shop this look'}</span>
            </button>
            
            {/* Affiliate Products */}
            {showProducts && (
              <div className="space-y-3">
                {post.affiliateLinks.map(link => (
                  <div key={link.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">{link.productName}</p>
                        <p className="text-gray-500 text-xs mb-1">
                          {post.brands.find(brand => brand.id === link.brandId)?.name}
                        </p>
                        <p className="font-bold text-sm">${link.price.toFixed(2)}</p>
                      </div>
                      <a 
                        href={link.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-black text-white text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-gray-800 transition"
                      >
                        Buy Now
                      </a>
                    </div>
                  </div>
                ))}
                <p className="text-xs text-gray-500 mt-2 italic">
                  *When you purchase through these links, {post.user?.name} earns a commission.
                </p>
              </div>
            )}
          </div>
          
          {/* Comment Input */}
          <div className="p-4 border-t border-gray-100">
            <form onSubmit={handleComment} className="flex items-center">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment..."
                className="flex-grow border-0 focus:ring-0 text-sm"
              />
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                disabled={!commentInput.trim()}
              >
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;