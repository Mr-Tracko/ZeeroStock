import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { SlidersHorizontal, ChevronDown, Sparkles, Search } from 'lucide-react'; // Icons for filter and recommendations
import BuyerSidebar from "./BuyerSidebar";

const SearchInventoryPage = () => {
  const navigate = useNavigate();

  // Dummy data for filters
  const categories = ['Raw Materials', 'Components', 'Machinery', 'Packaging', 'Chemicals', 'Electronics'];
  const conditions = ['New', 'Used - Like New', 'Used - Good', 'Used - Fair'];
  const regions = ['North India', 'South India', 'East India', 'West India', 'Central India'];

  // Dummy data for search results
  const searchResults = [
    {
      id: 'item-001',
      name: 'High-Grade Steel Coils',
      description: 'Excess prime steel coils, various gauges available.',
      price: '₹55,000 / Ton',
      quantity: '100 Tons',
      imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=250&fit=crop&crop=center',
      seller: 'MetalFab India',
    },
    {
      id: 'item-002',
      name: 'Electronic Microcontrollers',
      description: 'Batch of unused ATmega328P microcontrollers.',
      price: '₹120 / Unit',
      quantity: '5000 Units',
      imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop&crop=center',
      seller: 'ElectroCorp Pvt Ltd',
    },
    {
      id: 'item-003',
      name: 'Industrial Bearings (SKF)',
      description: 'Assorted SKF bearings, new in box.',
      price: '₹800 / Piece',
      quantity: '500 Pieces',
      imageUrl: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=400&h=250&fit=crop&crop=center',
      seller: 'Precision Parts Co.',
    },
    {
      id: 'item-004',
      name: 'Plastic Granules (HDPE)',
      description: 'Virgin HDPE granules, natural color.',
      price: '₹95 / Kg',
      quantity: '20 Tons',
      imageUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=250&fit=crop&crop=center',
      seller: 'PolyChem Solutions',
    },
    {
      id: 'item-005',
      name: 'CNC Machine Spares',
      description: 'Various spare parts for XYZ brand CNC machines.',
      price: '₹15,000',
      quantity: '1 Lot',
      imageUrl: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=400&h=250&fit=crop&crop=center',
      seller: 'MechTools India',
    },
    {
      id: 'item-006',
      name: 'Packaging Cartons (Custom Size)',
      description: 'Overstock of custom-sized corrugated cartons.',
      price: '₹15 / Piece',
      quantity: '10000 Pieces',
      imageUrl: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=400&h=250&fit=crop&crop=center',
      seller: 'PackRight Solutions',
    },
  ];

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar section */}
      <div className="w-64 m-5">
        <BuyerSidebar activeRoute="/buyer/search-inventory" />
      </div>

      {/* Main content section */}
      <div className="flex-1 ml-13 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Search Bar and Filters */}
          <Card className="bg-gray-800 border-gray-900/30 rounded-lg shadow-xl shadow-green-500/10">
            <CardHeader className="pb-4 border-b border-gray-900/20">
              <CardTitle className="text-2xl font-bold text-white flex items-center">
                <Search className="h-6 w-6 mr-2 text-green-400" /> Search Inventory
              </CardTitle>
              <CardDescription className="text-green-100">
                Find the excess manufacturing inventory you need.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {/* Main Search Input */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="text"
                  placeholder="Search by part number, category, or keyword..."
                  className="flex-grow bg-gray-700 border-gray-900/40 text-white placeholder:text-gray-400 focus:border-green-400 focus:ring-green-400/50 rounded-md px-4 py-2"
                  aria-label="Search inventory"
                />
                <Button className="shrink-0 bg-green-600 hover:bg-green-700 text-white rounded-md px-6 py-2 font-semibold transition-colors">
                  Search
                </Button>
              </div>

              {/* Advanced Filters */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-900/40 text-white focus:border-gray-900 focus:ring-green-400/50 rounded-md">
                    <SelectValue placeholder="Category" className="text-gray-400" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {categories.map(cat => (
                      <SelectItem 
                        key={cat} 
                        value={cat.toLowerCase().replace(/\s/g, '-')}
                        className="text-white hover:bg-gray-600 focus:bg-gray-600"
                      >
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="bg-gray-700 border-gray-900/40 text-white focus:border-gray-800 focus:ring-green-400/50 rounded-md">
                    <SelectValue placeholder="Condition" className="text-gray-400" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {conditions.map(cond => (
                      <SelectItem 
                        key={cond} 
                        value={cond.toLowerCase().replace(/\s/g, '-')}
                        className="text-white hover:bg-gray-600 focus:bg-gray-600"
                      >
                        {cond}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger className="bg-gray-700 border-green-500/40 text-white focus:border-green-400 focus:ring-green-400/50 rounded-md">
                    <SelectValue placeholder="Region" className="text-gray-400" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {regions.map(reg => (
                      <SelectItem 
                        key={reg} 
                        value={reg.toLowerCase().replace(/\s/g, '-')}
                        className="text-white hover:bg-gray-600 focus:bg-gray-600"
                      >
                        {reg}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                variant="outline" 
                className="w-full sm:w-auto flex items-center justify-center rounded-md border-green-500/40 text-green-200 hover:bg-green-500/10 hover:text-green-100 bg-transparent transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" /> More Filters
              </Button>
            </CardContent>
          </Card>

          {/* Search Results */}
          <h2 className="text-2xl font-bold text-green-400 mt-8 mb-6 flex items-center">
            <span className="text-green-400 mr-2">●</span> Search Results
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((item) => (
              <Card key={item.id} className="bg-gray-800 border-green-500/30 rounded-lg shadow-lg hover:shadow-green-500/20 transition-all duration-300 overflow-hidden hover:border-green-400/50">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-48 object-cover object-center"
                  onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop&crop=center'; }}
                />
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-lg font-semibold text-green-400">{item.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-300">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-4 space-y-2">
                  <p className="text-xl font-bold text-green-300">{item.price}</p>
                  <p className="text-sm text-gray-300">Quantity: <span className="text-green-200">{item.quantity}</span></p>
                  <Button
                    className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white rounded-md py-2 text-sm font-semibold transition-colors"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Personalized Recommendations */}
          <h2 className="text-2xl font-bold text-white mt-12 mb-6 flex items-center">
            <Sparkles className="h-6 w-6 text-green-400 mr-2" /> 
            <span className="text-green-400">Personalized Recommendations</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.slice(0, 3).map((item) => (
              <Card key={`rec-${item.id}`} className="bg-gray-800 border-green-400/40 rounded-lg shadow-lg hover:shadow-green-400/30 transition-all duration-300 overflow-hidden hover:border-green-400/70">
                <div className="relative">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-48 object-cover object-center"
                    onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop&crop=center'; }}
                  />
                  <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                    Recommended
                  </div>
                </div>
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-lg font-semibold text-green-400">{item.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-300">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="px-4 pb-4">
                  <p className="text-xl font-bold text-green-300">{item.price}</p>
                  <p className="text-sm text-gray-300 mt-2">Quantity: <span className="text-green-200">{item.quantity}</span></p>
                  <Button
                    className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white rounded-md py-2 text-sm font-semibold transition-colors"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    View Item
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchInventoryPage;