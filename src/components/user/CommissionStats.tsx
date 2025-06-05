import React from 'react';
import { TrendingUp, Box, ShoppingBag, Users } from 'lucide-react';

const CommissionStats: React.FC = () => {
  const stats = [
    {
      id: 1,
      name: 'Total Commission',
      value: '$1,245.50',
      change: '+12.5%',
      isPositive: true,
      icon: <TrendingUp className="h-6 w-6 text-green-500" />
    },
    {
      id: 2,
      name: 'Products Sold',
      value: '124',
      change: '+8.2%',
      isPositive: true,
      icon: <Box className="h-6 w-6 text-blue-500" />
    },
    {
      id: 3,
      name: 'Avg. Order Value',
      value: '$64.30',
      change: '-2.3%',
      isPositive: false,
      icon: <ShoppingBag className="h-6 w-6 text-purple-500" />
    },
    {
      id: 4,
      name: 'Followers Gained',
      value: '342',
      change: '+24.8%',
      isPositive: true,
      icon: <Users className="h-6 w-6 text-orange-500" />
    }
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-6 mb-6">
      <h3 className="font-semibold text-lg mb-4">Earnings Dashboard</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(stat => (
          <div key={stat.id} className="p-4 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
                <p className={`text-sm mt-1 ${stat.isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change} from last month
                </p>
              </div>
              <div className="bg-white p-2 rounded-lg shadow-sm">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-500">
          Become a verified Partner to unlock more features and higher commission rates.
        </p>
      </div>
    </div>
  );
};

export default CommissionStats;