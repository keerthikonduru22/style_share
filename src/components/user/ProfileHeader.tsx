import React from 'react';
import { User } from '../../types';
import Button from '../ui/Button';
import { DollarSign, Users } from 'lucide-react';

interface ProfileHeaderProps {
  user: User;
  isCurrentUser?: boolean;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  isCurrentUser = true,
}) => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
      {/* Cover Photo */}
      <div className="h-32 md:h-48 bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg mb-4"></div>
      
      <div className="flex flex-col md:flex-row md:items-end">
        {/* Avatar */}
        <div className="flex-shrink-0 -mt-16 md:-mt-20 mb-4 md:mb-0 md:mr-6">
          <img
            src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name || user.username)}`}
            alt={user.name || user.username}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white object-cover"
          />
        </div>
        
        {/* User Info */}
        <div className="flex-grow">
          <h1 className="text-2xl font-bold">{user.name || user.username}</h1>
          <p className="text-gray-500">@{user.username}</p>
          <p className="my-2">{user.bio || ''}</p>
          
          <div className="flex flex-wrap items-center gap-4 mt-3">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1 text-gray-500" />
              <span className="text-sm font-medium">{user.followers ?? 0} followers</span>
              <span className="mx-1 text-gray-300">•</span>
              <span className="text-sm">{user.following ?? 0} following</span>
            </div>
            
            {isCurrentUser && (
              <div className="flex items-center text-green-600">
                <DollarSign className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">${(user.commission ?? 0).toFixed(2)} earned</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex mt-4 md:mt-0 md:ml-4">
          {isCurrentUser ? (
            <Button variant="outline" size="sm">
              Edit Profile
            </Button>
          ) : (
            <Button variant="primary" size="sm">
              Follow
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;