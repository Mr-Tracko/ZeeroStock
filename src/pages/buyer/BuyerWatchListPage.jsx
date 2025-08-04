// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
// import { Button } from '../../components/ui/button';
// import { EyeOff, ShoppingCart, ExternalLink } from 'lucide-react'; // Icons
// import BuyerSidebar from "./BuyerSidebar";

// const BuyerWatchlistPage = () => {
//   const navigate = useNavigate();

//   // Dummy data for watchlist items
//   const watchlistItems = [
//     {
//       id: 'wl-001',
//       name: 'SMD Capacitors 1000pF',
//       description: 'High-quality surface mount capacitors, 0805 package.',
//       price: '₹0.05 / Unit',
//       quantity: '100,000 units available',
//       imageUrl: 'https://placehold.co/400x250/F0F9FF/000000?text=Capacitors',
//       seller: 'ElectroParts India',
//     },
//     {
//       id: 'wl-002',
//       name: 'Industrial Servo Motor',
//       description: '2kW AC Servo Motor with integrated drive.',
//       price: '₹245.00 / Unit',
//       quantity: '5 units available',
//       imageUrl: 'https://placehold.co/400x250/F0F9FF/000000?text=Servo+Motor',
//       seller: 'Automation Solutions',
//     },
//     {
//       id: 'wl-003',
//       name: 'Aluminium Extrusions',
//       description: 'Standard T-slot aluminium profiles, 6063-T5 alloy.',
//       price: '₹180 / Kg',
//       quantity: '500 Kg available',
//       imageUrl: 'https://placehold.co/400x250/F0F9FF/000000?text=Aluminium',
//       seller: 'AluFab Systems',
//     },
//   ];

//   const handleRemoveFromWatchlist = (itemId) => {
//     console.log(`Removing item ${itemId} from watchlist.`);
//     // In a real application, this would dispatch a Redux action
//     // or make an API call to update the user's watchlist.
//     // You'd also update the local state to reflect the change.
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 flex">
//       {/* Sidebar */}
//       <div className="w-64 m-5">
//         <BuyerSidebar activeRoute="/buyer/watchlist" />
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 ml-13 p-6">
//         <div className="max-w-7xl mx-auto space-y-8">
//           <Card className="bg-gray-800 border-gray-900/30 rounded-lg shadow-xl shadow-green-500/10">
//             <CardHeader className="pb-4 border-b border-gray-900/30">
//               <CardTitle className="text-2xl font-bold text-white flex items-center">
//                 <ShoppingCart className="h-6 w-6 mr-2 text-green-400" /> My Watchlist
//               </CardTitle>
//               <CardDescription className="text-green-100">
//                 Items you've saved for future consideration.
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="p-6">
//               {watchlistItems.length === 0 ? (
//                 <div className="text-center py-12 text-green-100">
//                   <p className="text-lg mb-4">Your watchlist is empty.</p>
//                   <Button 
//                     onClick={() => navigate('/search-inventory')}
//                     className="bg-green-600 hover:bg-green-700 text-white rounded-md py-2 text-base font-semibold transition-colors"
//                   >
//                     Start Browsing Inventory
//                   </Button>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {watchlistItems.map((item) => (
//                     <Card
//                       key={item.id}
//                       className="bg-gray-700 border-gray-900/30 rounded-lg shadow-md hover:shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 overflow-hidden"
//                     >
//                       <img
//                         src={item.imageUrl}
//                         alt={item.name}
//                         className="w-full h-48 object-cover object-center"
//                         onError={(e) => {
//                           e.target.onerror = null;
//                           e.target.src =
//                             'https://placehold.co/400x250/cccccc/000000?text=Image+Error';
//                         }}
//                       />
//                       <CardHeader className="p-4 pb-2">
//                         <CardTitle className="text-lg font-semibold text-white">{item.name}</CardTitle>
//                         <CardDescription className="text-sm text-green-200">{item.description}</CardDescription>
//                       </CardHeader>
//                       <CardContent className="px-4 pb-4 space-y-2">
//                         <p className="text-xl font-bold text-green-400">{item.price}</p>
//                         <p className="text-sm text-green-100">{item.quantity}</p>
//                         <p className="text-sm text-green-100">Seller: {item.seller}</p>
//                         <div className="flex gap-2 mt-4">
//                           <Button
//                             className="flex-grow bg-green-600 hover:bg-green-700 text-white rounded-md py-2 text-sm font-semibold transition-colors"
//                             onClick={() => navigate(`/product/${item.id}`)}
//                           >
//                             <ExternalLink className="h-4 w-4 mr-2" /> View Details
//                           </Button>
//                           <Button
//                             variant="outline"
//                             size="icon"
//                             className="shrink-0 border-red-500 text-red-500 hover:bg-red-900/30 bg-gray-600"
//                             onClick={() => handleRemoveFromWatchlist(item.id)}
//                             aria-label="Remove from watchlist"
//                           >
//                             <EyeOff className="h-4 w-4" />
//                           </Button>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   ))}
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BuyerWatchlistPage;

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { EyeOff, ShoppingCart, ExternalLink, Heart, Package, Star } from 'lucide-react';
import BuyerSidebar from './BuyerSidebar';

const BuyerWatchlistPage = () => {
  const navigate = (path) => {
    console.log(`Navigating to: ${path}`);
    // In a real app, this would use react-router-dom
  };

  // Professional product data with real-looking images
  const watchlistItems = [
    {
      id: 'wl-001',
      name: 'SMD Capacitors 1000pF',
      description: 'High-quality surface mount capacitors, 0805 package, ±5% tolerance',
      price: '₹0.05',
      originalPrice: '₹0.07',
      unit: 'Unit',
      quantity: '100,000 units available',
      imageUrl: '/capa.jpeg',
      seller: 'ElectroParts India',
      rating: 4.8,
      inStock: true,
      category: 'Electronic Components'
    },
    {
      id: 'wl-002',
      name: 'Industrial Servo Motor',
      description: '2kW AC Servo Motor with integrated drive, IP65 rated',
      price: '₹24,500',
      originalPrice: '₹28,000',
      unit: 'Unit',
      quantity: '5 units available',
      imageUrl: '/capacitor.jpeg',
      seller: 'Automation Solutions',
      rating: 4.9,
      inStock: true,
      category: 'Industrial Equipment'
    },
    {
      id: 'wl-003',
      name: 'Aluminium Extrusions',
      description: 'Standard T-slot aluminium profiles, 6063-T5 alloy, anodized finish',
      price: '₹180',
      originalPrice: '₹220',
      unit: 'Kg',
      quantity: '500 Kg available',
      imageUrl: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=300&fit=crop&auto=format',
      seller: 'AluFab Systems',
      rating: 4.7,
      inStock: true,
      category: 'Raw Materials'
    },
    {
      id: 'wl-004',
      name: 'Industrial Bearings Set',
      description: 'Deep groove ball bearings, stainless steel, sealed design',
      price: '₹1,250',
      originalPrice: '₹1,450',
      unit: 'Set',
      quantity: '25 sets available',
      imageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop&auto=format',
      seller: 'Precision Parts Co.',
      rating: 4.6,
      inStock: true,
      category: 'Mechanical Parts'
    },
    {
      id: 'wl-005',
      name: 'PCB Assembly Kit',
      description: 'Complete PCB with components, tested and quality assured',
      price: '₹850',
      originalPrice: '₹1,000',
      unit: 'Unit',
      quantity: '50 units available',
      imageUrl: '/kit.jpeg',
      seller: 'TechCircuit Ltd.',
      rating: 4.8,
      inStock: false,
      category: 'Electronic Components'
    },
    {
      id: 'wl-006',
      name: 'Hydraulic Cylinders',
      description: 'Double-acting hydraulic cylinders, 3000 PSI rated',
      price: '₹15,500',
      originalPrice: '₹17,800',
      unit: 'Unit',
      quantity: '8 units available',
      imageUrl: '/cylinders.jpeg',
      seller: 'HydroTech Industries',
      rating: 4.9,
      inStock: true,
      category: 'Hydraulic Systems'
    }
  ];

  const handleRemoveFromWatchlist = (itemId) => {
    console.log(`Removing item ${itemId} from watchlist.`);
  };

  const calculateDiscount = (original, current) => {
    const discount = ((parseFloat(original.replace(/[₹,]/g, '')) - parseFloat(current.replace(/[₹,]/g, ''))) / parseFloat(original.replace(/[₹,]/g, '')) * 100);
    return Math.round(discount);
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <div className="w-64 m-5">
        <BuyerSidebar activeRoute="/buyer/watchlist" />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-13 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header Section */}
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 backdrop-blur-sm border border-gray-600/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center mb-2">
                  <Heart className="h-8 w-8 mr-3 text-red-400" />
                  My Watchlist
                </h1>
                <p className="text-gray-300">Track and manage your favorite products</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-400">{watchlistItems.length}</div>
                <div className="text-sm text-gray-400">Items Saved</div>
              </div>
            </div>
          </div>

          {/* Watchlist Items */}
          <div className="space-y-6">
            {watchlistItems.length === 0 ? (
              <Card className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl shadow-2xl">
                <CardContent className="p-12 text-center">
                  <Package className="h-16 w-16 mx-auto text-gray-500 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Your watchlist is empty</h3>
                  <p className="text-gray-400 mb-6">Start adding items to keep track of products you're interested in</p>
                  <Button 
                    onClick={() => navigate('/search-inventory')}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Browse Products
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {watchlistItems.map((item) => (
                  <Card
                    key={item.id}
                    className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 backdrop-blur-sm border-gray-600/30 rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 overflow-hidden group"
                  >
                    <div className="relative">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop&auto=format';
                        }}
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-blue-600/90 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-medium">
                          {item.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className={`px-2 py-1 rounded-md text-xs font-medium backdrop-blur-sm ${
                          item.inStock 
                            ? 'bg-green-600/90 text-white' 
                            : 'bg-red-600/90 text-white'
                        }`}>
                          {item.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                      {item.originalPrice && (
                        <div className="absolute bottom-3 left-3">
                          <span className="bg-red-600/90 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-bold">
                            {calculateDiscount(item.originalPrice, item.price)}% OFF
                          </span>
                        </div>
                      )}
                    </div>

                    <CardContent className="p-5">
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1 line-clamp-1">{item.name}</h3>
                          <p className="text-sm text-gray-400 line-clamp-2">{item.description}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="flex items-center">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-300 ml-1">{item.rating}</span>
                          </div>
                          <span className="text-gray-500">•</span>
                          <span className="text-sm text-gray-400">{item.seller}</span>
                        </div>

                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-green-400">{item.price}</span>
                          <span className="text-sm text-gray-400">/ {item.unit}</span>
                          {item.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">{item.originalPrice}</span>
                          )}
                        </div>

                        <p className="text-sm text-gray-300">{item.quantity}</p>

                        <div className="flex gap-3 pt-2">
                          <Button
                            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-lg py-2.5 text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
                            onClick={() => navigate(`/product/${item.id}`)}
                            disabled={!item.inStock}
                          >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            {item.inStock ? 'View Details' : 'Notify Me'}
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            className="border-red-500/50 text-red-400 hover:bg-red-900/30 hover:border-red-400 bg-gray-700/50 backdrop-blur-sm rounded-lg transition-all duration-300"
                            onClick={() => handleRemoveFromWatchlist(item.id)}
                            aria-label="Remove from watchlist"
                          >
                            <EyeOff className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Stats Footer */}
          {watchlistItems.length > 0 && (
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 backdrop-blur-sm border border-gray-600/30 rounded-xl p-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-400">{watchlistItems.length}</div>
                  <div className="text-sm text-gray-400">Total Items</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-400">{watchlistItems.filter(item => item.inStock).length}</div>
                  <div className="text-sm text-gray-400">In Stock</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-400">
                    {watchlistItems.reduce((acc, item) => acc + item.rating, 0) / watchlistItems.length}
                  </div>
                  <div className="text-sm text-gray-400">Avg Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">
                    {new Set(watchlistItems.map(item => item.category)).size}
                  </div>
                  <div className="text-sm text-gray-400">Categories</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BuyerWatchlistPage;