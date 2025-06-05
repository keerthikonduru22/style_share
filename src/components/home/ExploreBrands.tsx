import React from 'react';
import { brands } from '../../data/mockData';
import { Link } from '../ui/Link';

const ExploreBrands: React.FC = () => {
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">Popular Brands</h3>
        <Link to="/brands" className="text-sm text-black hover:text-gray-600">
          View all
        </Link>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {brands.slice(0, 8).map(brand => (
          <Link 
            key={brand.id} 
            to={`/brand/${brand.id}`} 
            className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-2">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="w-8 h-8" />
              ) : (
                <span className="text-xl font-semibold text-gray-500">
                  {brand.name.charAt(0)}
                </span>
              )}
            </div>
            <span className="text-sm font-medium">{brand.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ExploreBrands;