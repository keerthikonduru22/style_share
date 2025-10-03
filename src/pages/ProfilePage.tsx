import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import ProfileHeader from '../components/user/ProfileHeader';
import OutfitCard from '../components/outfit/OutfitCard';
import CommissionStats from '../components/user/CommissionStats';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'stats'>('posts');
  const [user, setUser] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [savedPosts, setSavedPosts] = useState<any[]>([]);

  useEffect(() => {
    // Assume user ID is passed via query param or context after login
    // For demo, get userId from localStorage (replace with context or prop in production)
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData._id) {
      fetch(`http://localhost:4000/api/users/${userData._id}`)
        .then(res => res.json())
        .then(profile => setUser(profile));
      fetch(`http://localhost:4000/api/posts?userId=${userData._id}`)
        .then(res => res.json())
        .then(data => setPosts(data));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-6">
        {user && <ProfileHeader user={user} isCurrentUser={true} />}
        {/* Profile Tabs */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm mb-6">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === 'posts'
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Posts
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === 'saved'
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Saved
            </button>
            <button
              onClick={() => setActiveTab('stats')}
              className={`flex-1 py-3 text-sm font-medium ${
                activeTab === 'stats'
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Earnings
            </button>
          </div>
        </div>
        
        {/* Tab Content */}
        <div>
          {activeTab === 'posts' && (
            <div className="space-y-6">
              {posts.length > 0 ? (
                posts.map(post => <OutfitCard key={post.id} post={post} />)
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No posts yet. Share your first outfit!</p>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'saved' && (
            <div className="space-y-6">
              {savedPosts.length > 0 ? (
                savedPosts.map(post => <OutfitCard key={post.id} post={post} />)
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">No saved posts yet. Browse the feed to find outfits you like!</p>
                </div>
              )}
            </div>
          )}
          
          {activeTab === 'stats' && (
            <div>
              <CommissionStats />
              
              <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Top Performing Products</h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Product
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Sales
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Commission
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Conversion
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gray-100 rounded-md mr-3"></div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">Ultraboost Shoes</div>
                              <div className="text-sm text-gray-500">Adidas</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          42
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          $420.00
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          4.8%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gray-100 rounded-md mr-3"></div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">501 Original Fit Jeans</div>
                              <div className="text-sm text-gray-500">Levi's</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          38
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          $372.40
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          5.2%
                        </td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 bg-gray-100 rounded-md mr-3"></div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">Oversized Blazer</div>
                              <div className="text-sm text-gray-500">Zara</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          24
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          $215.76
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          3.9%
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;