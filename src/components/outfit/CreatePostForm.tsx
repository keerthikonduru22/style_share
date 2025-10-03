import React, { useState } from 'react';
import { Upload, Plus, X } from 'lucide-react';
import Button from '../ui/Button';
import { brands } from '../../data/mockData';
import { Brand, AffiliateLink } from '../../types';

const CreatePostForm: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<Brand[]>([]);
  const [showBrandSelector, setShowBrandSelector] = useState(false);
  const [affiliateLinks, setAffiliateLinks] = useState<Partial<AffiliateLink>[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBrandSelect = (brand: Brand) => {
    if (!selectedBrands.find(b => b.id === brand.id)) {
      setSelectedBrands([...selectedBrands, brand]);
    }
    setShowBrandSelector(false);
  };

  const handleRemoveBrand = (brandId: string) => {
    setSelectedBrands(selectedBrands.filter(brand => brand.id !== brandId));
    setAffiliateLinks(affiliateLinks.filter(link => link.brandId !== brandId));
  };

  const addAffiliateLink = (brandId: string) => {
    setAffiliateLinks([
      ...affiliateLinks,
      {
        brandId,
        productName: '',
        price: 0,
        url: ''
      }
    ]);
  };

  const updateAffiliateLink = (index: number, field: keyof AffiliateLink, value: string | number) => {
    const updatedLinks = [...affiliateLinks];
    updatedLinks[index] = {
      ...updatedLinks[index],
      [field]: value
    };
    setAffiliateLinks(updatedLinks);
  };

  const removeAffiliateLink = (index: number) => {
    const updatedLinks = [...affiliateLinks];
    updatedLinks.splice(index, 1);
    setAffiliateLinks(updatedLinks);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      const res = await fetch('http://localhost:4000/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user._id,
          image: selectedImage,
          description,
          brands: selectedBrands.map(b => b.name),
          affiliateLinks
        })
      });
      if (res.ok) {
        alert('Post created successfully!');
      } else {
        alert('Failed to create post');
      }
    } catch (err) {
      alert('Server error');
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
      <h2 className="text-2xl font-bold mb-6">Create New Post</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Upload Image</label>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
            {selectedImage ? (
              <div className="w-full h-64 relative">
                <img src={selectedImage} alt="Preview" className="w-full h-full object-contain" />
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md text-gray-600 hover:text-red-500"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-black hover:text-gray-700">
                    <span>Upload a photo</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageUpload} />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-200 py-2 px-3 shadow-sm focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
            placeholder="Share details about your outfit..."
          />
        </div>
        
        {/* Brand Tagging */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Tag Brands</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedBrands.map(brand => (
              <div key={brand.id} className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                <span className="text-sm">{brand.name}</span>
                <button 
                  type="button" 
                  onClick={() => handleRemoveBrand(brand.id)} 
                  className="ml-1 text-gray-500 hover:text-red-500"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setShowBrandSelector(!showBrandSelector)}
              className="flex items-center bg-gray-100 rounded-full px-3 py-1 text-sm text-gray-600 hover:bg-gray-200"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Brand
            </button>
          </div>
          
          {/* Brand Selector Dropdown */}
          {showBrandSelector && (
            <div className="mt-2 p-2 bg-white rounded-lg shadow-lg border border-gray-200 max-h-48 overflow-y-auto">
              {brands.map(brand => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleBrandSelect(brand)}
                  className="block w-full text-left px-3 py-2 text-sm rounded hover:bg-gray-50"
                >
                  {brand.name}
                </button>
              ))}
            </div>
          )}
        </div>
        
        {/* Affiliate Links */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-gray-700">Affiliate Links</label>
            <p className="text-xs text-gray-500">Earn commission from sales</p>
          </div>
          
          {selectedBrands.length > 0 && (
            <div className="space-y-4">
              {selectedBrands.map(brand => {
                const brandLinks = affiliateLinks.filter(link => link.brandId === brand.id);
                return (
                  <div key={brand.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-sm font-medium">{brand.name}</h4>
                      <button
                        type="button"
                        onClick={() => addAffiliateLink(brand.id)}
                        className="text-xs text-black hover:text-gray-700 flex items-center"
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Add Product
                      </button>
                    </div>
                    
                    {brandLinks.length > 0 ? (
                      <div className="space-y-3">
                        {brandLinks.map((link, index) => {
                          const linkIndex = affiliateLinks.findIndex(l => 
                            l.brandId === link.brandId && l.productName === link.productName && l.url === link.url
                          );
                          
                          return (
                            <div key={index} className="space-y-2 p-2 bg-white rounded-md border border-gray-200">
                              <div className="flex justify-between">
                                <label className="text-xs font-medium">Product Name</label>
                                <button
                                  type="button"
                                  onClick={() => removeAffiliateLink(linkIndex)}
                                  className="text-gray-400 hover:text-red-500"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                              <input
                                type="text"
                                value={link.productName || ''}
                                onChange={(e) => updateAffiliateLink(linkIndex, 'productName', e.target.value)}
                                className="w-full text-sm border border-gray-200 rounded px-2 py-1"
                                placeholder="e.g. Classic Jeans"
                              />
                              
                              <div className="flex space-x-2">
                                <div className="w-1/3">
                                  <label className="text-xs font-medium">Price ($)</label>
                                  <input
                                    type="number"
                                    value={link.price || ''}
                                    onChange={(e) => updateAffiliateLink(linkIndex, 'price', parseFloat(e.target.value))}
                                    className="w-full text-sm border border-gray-200 rounded px-2 py-1"
                                    placeholder="29.99"
                                    min="0"
                                    step="0.01"
                                  />
                                </div>
                                <div className="w-2/3">
                                  <label className="text-xs font-medium">Affiliate Link</label>
                                  <input
                                    type="url"
                                    value={link.url || ''}
                                    onChange={(e) => updateAffiliateLink(linkIndex, 'url', e.target.value)}
                                    className="w-full text-sm border border-gray-200 rounded px-2 py-1"
                                    placeholder="https://example.com/product?ref=your_id"
                                  />
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500 italic">No products added yet</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          
          {selectedBrands.length === 0 && (
            <p className="text-sm text-gray-500 italic">Tag brands to add affiliate links</p>
          )}
        </div>
        
        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            isLoading={isLoading}
            disabled={!selectedImage || !description || selectedBrands.length === 0}
          >
            Post Outfit
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;