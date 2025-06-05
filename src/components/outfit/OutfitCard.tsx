import React, { useState } from 'react';
import { Heart, MessageCircle, Bookmark, Share2, ShoppingBag } from 'lucide-react';
import { OutfitPost } from '../../types';
import { Link } from '../ui/Link';
import { formatDistanceToNow } from '../../utils/dateUtils';

interface OutfitCardProps {
  post: OutfitPost;
}

const OutfitCard: React.FC<OutfitCardProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.liked);
  const [isSaved, setIsSaved] = useState(post.saved);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showProducts, setShowProducts] = useState(false);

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

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md mb-6">
      {/* Post Header */}
      <div className="p-4 flex items-center justify-between">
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
        <button className="text-gray-400 hover:text-gray-600">
          <span className="sr-only">More options</span>
          <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
          </svg>
        </button>
      </div>

      {/* Post Image */}
      <div className="relative">
        <img 
          src={post.image} 
          alt="Outfit post" 
          className="w-full h-[400px] object-cover"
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

      {/* Post Actions */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleLike}
            className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-gray-700'}`}
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">{likesCount}</span>
          </button>
          <Link to={`/post/${post.id}`} className="flex items-center space-x-1 text-gray-500 hover:text-gray-700">
            <MessageCircle className="h-5 w-5" />
            <span className="text-sm font-medium">{post.comments}</span>
          </Link>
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

      {/* Post Content */}
      <div className="p-4">
        <p className="text-gray-800 text-sm mb-2">{post.description}</p>
        <p className="text-xs text-gray-500">{formatDistanceToNow(new Date(post.timestamp))}</p>
        
        {/* Shop the Look Button */}
        <button 
          onClick={() => setShowProducts(!showProducts)}
          className="mt-3 flex items-center space-x-2 text-sm font-medium text-gray-900 hover:text-gray-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{showProducts ? 'Hide products' : 'Shop this look'}</span>
        </button>
        
        {/* Affiliate Products */}
        {showProducts && (
          <div className="mt-3 space-y-3">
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
    </div>
  );
};

export default OutfitCard;