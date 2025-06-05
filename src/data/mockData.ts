import { User, OutfitPost, Brand, AffiliateLink, Comment } from '../types';

export const users: User[] = [
  {
    id: '1',
    username: 'fashionista',
    name: 'Sophie Williams',
    avatar: 'https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Fashion lover & content creator | NYC based',
    followers: 5432,
    following: 342,
    commission: 1245.50
  },
  {
    id: '2',
    username: 'style_maven',
    name: 'Alex Chen',
    avatar: 'https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Minimalist style enthusiast | SF',
    followers: 8912,
    following: 512,
    commission: 2780.25
  },
  {
    id: '3',
    username: 'urban_chic',
    name: 'Jordan Taylor',
    avatar: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Street style and sustainable fashion | London',
    followers: 3245,
    following: 267,
    commission: 895.75
  }
];

export const brands: Brand[] = [
  { id: '1', name: 'Nike' },
  { id: '2', name: 'Levi\'s' },
  { id: '3', name: 'Zara' },
  { id: '4', name: 'H&M' },
  { id: '5', name: 'Adidas' },
  { id: '6', name: 'Uniqlo' },
  { id: '7', name: 'Madewell' },
  { id: '8', name: 'Everlane' }
];

export const affiliateLinks: AffiliateLink[] = [
  {
    id: '1',
    brandId: '5',
    url: 'https://example.com/product1',
    productName: 'Ultraboost Shoes',
    price: 180
  },
  {
    id: '2',
    brandId: '2',
    url: 'https://example.com/product2',
    productName: '501 Original Fit Jeans',
    price: 98
  },
  {
    id: '3',
    brandId: '1',
    url: 'https://example.com/product3',
    productName: 'Air Max 270',
    price: 150
  },
  {
    id: '4',
    brandId: '3',
    url: 'https://example.com/product4',
    productName: 'Oversized Blazer',
    price: 89.99
  },
  {
    id: '5',
    brandId: '6',
    url: 'https://example.com/product5',
    productName: 'AIRism T-Shirt',
    price: 19.90
  },
  {
    id: '6',
    brandId: '7',
    url: 'https://example.com/product6',
    productName: 'Perfect Vintage Jean',
    price: 128
  }
];

export const posts: OutfitPost[] = [
  {
    id: '1',
    userId: '1',
    image: 'https://images.pexels.com/photos/9775939/pexels-photo-9775939.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Today\'s OOTD! Loving this comfy casual look for spring. The jacket is vintage but I\'ve linked similar options below!',
    likes: 432,
    comments: 27,
    timestamp: '2025-03-15T14:23:00Z',
    brands: [brands[1], brands[5]],
    affiliateLinks: [affiliateLinks[1], affiliateLinks[0]],
    saved: false,
    liked: true
  },
  {
    id: '2',
    userId: '2',
    image: 'https://images.pexels.com/photos/3755706/pexels-photo-3755706.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Minimalist vibes for the office today. These Everlane pants are perfect for work and so comfortable!',
    likes: 215,
    comments: 14,
    timestamp: '2025-03-14T09:45:00Z',
    brands: [brands[7], brands[5]],
    affiliateLinks: [affiliateLinks[5], affiliateLinks[0]],
    saved: true,
    liked: false
  },
  {
    id: '3',
    userId: '3',
    image: 'https://images.pexels.com/photos/2887766/pexels-photo-2887766.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Evening out in the city. This Zara blazer is my go-to for a night out - perfect with jeans or a dress!',
    likes: 345,
    comments: 19,
    timestamp: '2025-03-13T18:30:00Z',
    brands: [brands[2], brands[1]],
    affiliateLinks: [affiliateLinks[3], affiliateLinks[1]],
    saved: false,
    liked: false
  },
  {
    id: '4',
    userId: '1',
    image: 'https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    description: 'Weekend brunch outfit! These Nike sneakers are so versatile and go with everything.',
    likes: 289,
    comments: 23,
    timestamp: '2025-03-12T11:15:00Z',
    brands: [brands[0], brands[3]],
    affiliateLinks: [affiliateLinks[2], affiliateLinks[4]],
    saved: true,
    liked: true
  }
];

export const comments: Comment[] = [
  {
    id: '1',
    userId: '2',
    user: users[1],
    content: 'Love this look! Where did you find that vintage jacket?',
    timestamp: '2025-03-15T14:45:00Z'
  },
  {
    id: '2',
    userId: '3',
    user: users[2],
    content: 'Those jeans fit perfectly! Just ordered a pair with your link.',
    timestamp: '2025-03-15T15:12:00Z'
  },
  {
    id: '3',
    userId: '1',
    user: users[0],
    content: 'So chic! The minimalist vibes are everything.',
    timestamp: '2025-03-14T10:30:00Z'
  },
  {
    id: '4',
    userId: '3',
    user: users[2],
    content: 'Just got those same shoes! They\'re so comfortable.',
    timestamp: '2025-03-12T12:05:00Z'
  }
];

// Helper function to get user by ID
export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};

// Helper function to get post with user data
export const getPostsWithUserData = (): OutfitPost[] => {
  return posts.map(post => ({
    ...post,
    user: getUserById(post.userId)
  }));
};

// Helper function to get post by ID
export const getPostById = (id: string): OutfitPost | undefined => {
  const post = posts.find(post => post.id === id);
  if (post) {
    return {
      ...post,
      user: getUserById(post.userId)
    };
  }
  return undefined;
};

// Helper function to get comments for a post
export const getCommentsForPost = (postId: string): Comment[] => {
  // In a real app, we would filter comments by postId
  // For this demo, we'll just return the first 2 comments for odd-numbered posts
  // and the last 2 comments for even-numbered posts
  const postIdNum = parseInt(postId, 10);
  if (postIdNum % 2 === 1) {
    return comments.slice(0, 2);
  } else {
    return comments.slice(2, 4);
  }
};