import React from 'react';
import Navbar from '../components/layout/Navbar';
import OutfitCard from '../components/outfit/OutfitCard';
import ExploreBrands from '../components/home/ExploreBrands';
import { getPostsWithUserData } from '../data/mockData';

const HomePage: React.FC = () => {
  const posts = getPostsWithUserData();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Content - Feed */}
          <div className="lg:w-2/3">
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-4">Your Feed</h2>
              
              {posts.map(post => (
                <OutfitCard key={post.id} post={post} />
              ))}
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:w-1/3">
            <ExploreBrands />
            
            {/* Suggested Users */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">Suggested Users</h3>
                <button className="text-sm text-black hover:text-gray-600">
                  See All
                </button>
              </div>
              
              <div className="space-y-4">
                {/* Suggested User 1 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src="https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400" 
                      alt="User" 
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm">Morgan Smith</p>
                      <p className="text-xs text-gray-500">@morgan_style</p>
                    </div>
                  </div>
                  <button className="text-xs font-medium px-3 py-1 bg-black text-white rounded-full hover:bg-gray-800">
                    Follow
                  </button>
                </div>
                
                {/* Suggested User 2 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src="https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=400" 
                      alt="User" 
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm">Ryan Johnson</p>
                      <p className="text-xs text-gray-500">@street_ryan</p>
                    </div>
                  </div>
                  <button className="text-xs font-medium px-3 py-1 bg-black text-white rounded-full hover:bg-gray-800">
                    Follow
                  </button>
                </div>
                
                {/* Suggested User 3 */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=400" 
                      alt="User" 
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm">Tina Wilson</p>
                      <p className="text-xs text-gray-500">@tina_fashionista</p>
                    </div>
                  </div>
                  <button className="text-xs font-medium px-3 py-1 bg-black text-white rounded-full hover:bg-gray-800">
                    Follow
                  </button>
                </div>
              </div>
            </div>
            
            {/* Featured Trends */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6">
              <h3 className="font-semibold text-lg mb-4">Trending Styles</h3>
              
              <div className="space-y-3">
                <div className="rounded-lg overflow-hidden relative h-32">
                  <img 
                    src="https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Minimalist Style" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-medium">Minimalist Style</p>
                      <p className="text-xs text-gray-200">1.2k posts</p>
                    </div>
                  </div>
                </div>
                
                <div className="rounded-lg overflow-hidden relative h-32">
                  <img 
                    src="https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Streetwear" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-medium">Streetwear</p>
                      <p className="text-xs text-gray-200">3.5k posts</p>
                    </div>
                  </div>
                </div>
                
                <div className="rounded-lg overflow-hidden relative h-32">
                  <img 
                    src="https://images.pexels.com/photos/7679630/pexels-photo-7679630.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                    alt="Vintage Revival" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-medium">Vintage Revival</p>
                      <p className="text-xs text-gray-200">892 posts</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;