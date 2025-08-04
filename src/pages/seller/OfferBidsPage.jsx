import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Check, X, Reply, DollarSign, Package, Clock } from 'lucide-react'; // Icons
import SellerSidebar from "./SellerSidebar";

const OffersBidsPage = () => {
  const navigate = useNavigate();

  // Dummy data for offers/bids
  const [offers, setOffers] = useState([
    {
      id: 'OFF-001',
      listingId: 'LST-001',
      productName: 'High-Grade Steel Coils',
      // buyer: 'Bharat Steels',
      type: 'Offer',
      amount: '₹52,000 / Ton',
      quantity: '100 Tons',
      status: 'Pending',
      date: '2024-07-22',
    },
    {
      id: 'BID-001',
      listingId: 'LST-003',
      productName: 'Industrial Bearings (SKF)',
      // buyer: 'Precision Mech',
      type: 'Bid',
      amount: '₹850 / Piece',
      quantity: '500 Pieces',
      status: 'Pending',
      date: '2024-07-21',
    },
    {
      id: 'OFF-002',
      listingId: 'LST-002',
      productName: 'Electronic Microcontrollers',
      // buyer: 'Digital Systems',
      type: 'Offer',
      amount: '₹110 / Unit',
      quantity: '5000 Units',
      status: 'Pending',
      date: '2024-07-20',
    },
    {
      id: 'OFF-003',
      listingId: 'LST-005',
      productName: 'CNC Machine Spares',
      // buyer: 'Advanced Mfg. Co.',
      type: 'Offer',
      amount: '₹14,000 / Lot',
      quantity: '1 Lot',
      status: 'Accepted',
      date: '2024-07-19',
    },
    {
      id: 'BID-002',
      listingId: 'LST-001',
      productName: 'High-Grade Steel Coils',
      // buyer: 'SteelCorp',
      type: 'Bid',
      amount: '₹53,000 / Ton',
      quantity: '100 Tons',
      status: 'Rejected',
      date: '2024-07-18',
    },
  ]);

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogAction, setDialogAction] = useState(null); // 'accept', 'reject', 'counter'
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [counterAmount, setCounterAmount] = useState('');

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Pending':
        return 'yellow';
      case 'Accepted':
        return 'green';
      case 'Rejected':
        return 'red';
      case 'Countered':
        return 'blue';
      default:
        return 'default';
    }
  };

  const getStatusBadgeClasses = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'Accepted':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Rejected':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Countered':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleAction = (action, offer) => {
    setSelectedOffer(offer);
    setDialogAction(action);
    setIsDialogOpen(true);
    if (action === 'counter') {
      setCounterAmount(offer.amount.replace(/[^0-9.]/g, '')); // Pre-fill with current amount
    }
  };

  const confirmAction = () => {
    if (!selectedOffer) return;

    let updatedOffers = offers.map(o => {
      if (o.id === selectedOffer.id) {
        if (dialogAction === 'accept') {
          return { ...o, status: 'Accepted' };
        } else if (dialogAction === 'reject') {
          return { ...o, status: 'Rejected' };
        } else if (dialogAction === 'counter') {
          return { ...o, status: 'Countered', amount: `₹${parseFloat(counterAmount).toLocaleString('en-IN')} / ${selectedOffer.quantity.split(' ')[1]}` };
        }
      }
      return o;
    });
    setOffers(updatedOffers);

    console.log(`${dialogAction} action confirmed for offer ${selectedOffer.id}`);
    // In a real app, dispatch Redux action or API call to update offer status
    alert(`Offer ${selectedOffer.id} ${dialogAction}ed!`); // Replace with Shadcn Toast/Dialog
    setIsDialogOpen(false);
    setSelectedOffer(null);
    setCounterAmount('');
  };

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <div className="w-64 m-5">
        <SellerSidebar activeRoute="/seller/offers-bids" />
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-13 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Card className="bg-gray-800 border-gray-700 rounded-lg shadow-xl">
            <CardHeader className="pb-4 border-b border-gray-700">
              <CardTitle className="text-2xl font-bold text-white flex items-center">
                <DollarSign className="h-6 w-6 mr-2 text-green-400" /> Offers & Bids
              </CardTitle>
              <CardDescription className="text-gray-300">
                Review and respond to offers and bids on your active listings.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6">
              {offers.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <p className="text-lg mb-4">No offers or bids received yet.</p>
                  <Button 
                    onClick={() => navigate('/seller/list-new-item')}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    List Your First Item
                  </Button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-gray-700 hover:bg-gray-700/50">
                        <TableHead className="text-gray-300 font-semibold">Product</TableHead>
                        {/* <TableHead className="text-gray-300 font-semibold">Buyer</TableHead> */}
                        <TableHead className="text-gray-300 font-semibold">Type</TableHead>
                        <TableHead className="text-gray-300 font-semibold">Amount</TableHead>
                        <TableHead className="text-gray-300 font-semibold">Quantity</TableHead>
                        <TableHead className="text-gray-300 font-semibold">Status</TableHead>
                        <TableHead className="text-gray-300 font-semibold">Date</TableHead>
                        <TableHead className="text-right text-gray-300 font-semibold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {offers.map((offer) => (
                        <TableRow key={offer.id} className="border-gray-700 hover:bg-gray-700/30 transition-colors">
                          <TableCell className="font-medium">
                            <a 
                              href={`/product/${offer.listingId}`} 
                              className="text-green-400 hover:text-green-300 hover:underline transition-colors"
                            >
                              {offer.productName}
                            </a>
                          </TableCell>
                          {/* <TableCell className="text-gray-300">{offer.buyer}</TableCell> */}
                          <TableCell className="text-gray-300">{offer.type}</TableCell>
                          <TableCell className="text-gray-300 font-semibold">{offer.amount}</TableCell>
                          <TableCell className="text-gray-300">{offer.quantity}</TableCell>
                          <TableCell>
                            <Badge 
                              className={`rounded-full px-3 py-1 text-xs font-medium border ${getStatusBadgeClasses(offer.status)}`}
                            >
                              {offer.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-300">{offer.date}</TableCell>
                          <TableCell className="text-right">
                            {offer.status === 'Pending' && (
                              <div className="flex justify-end gap-2">
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-green-400 hover:text-green-300 hover:bg-green-500/10 transition-colors" 
                                  onClick={() => handleAction('accept', offer)}
                                >
                                  <Check className="h-4 w-4 mr-1" /> Accept
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors" 
                                  onClick={() => handleAction('reject', offer)}
                                >
                                  <X className="h-4 w-4 mr-1" /> Reject
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm" 
                                  className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 transition-colors" 
                                  onClick={() => handleAction('counter', offer)}
                                >
                                  <Reply className="h-4 w-4 mr-1" /> Counter
                                </Button>
                              </div>
                            )}
                            {(offer.status === 'Accepted' || offer.status === 'Countered') && (
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-gray-300 hover:text-white hover:bg-gray-600 transition-colors"
                                onClick={() => navigate(`/seller/order-details/${offer.id}`)}
                              >
                                View Order
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-gray-800 border-gray-700 text-white">
          <DialogHeader>
            <DialogTitle className="text-white">
              {dialogAction === 'accept' && 'Accept Offer'}
              {dialogAction === 'reject' && 'Reject Offer'}
              {dialogAction === 'counter' && 'Counter Offer'}
            </DialogTitle>
            <DialogDescription className="text-gray-300">
              {/* {dialogAction === 'accept' && `Are you sure you want to accept this offer from ${selectedOffer?.buyer}?`} */}
              {/* {dialogAction === 'reject' && `Are you sure you want to reject this offer from ${selectedOffer?.buyer}?`} */}
              {/* {dialogAction === 'counter' && `Enter your counter offer amount for ${selectedOffer?.buyer}.`} */}
            </DialogDescription>
          </DialogHeader>
          
          {dialogAction === 'counter' && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="counter-amount" className="text-right text-gray-300">
                  Amount
                </Label>
                <Input
                  id="counter-amount"
                  type="number"
                  value={counterAmount}
                  onChange={(e) => setCounterAmount(e.target.value)}
                  className="col-span-3 bg-gray-700 border-gray-600 text-white focus:border-green-500 focus:ring-green-500"
                  placeholder="Enter counter amount"
                />
              </div>
            </div>
          )}
          
          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => setIsDialogOpen(false)}
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              Cancel
            </Button>
            <Button 
              onClick={confirmAction}
              className={`
                ${dialogAction === 'accept' ? 'bg-green-600 hover:bg-green-700' : ''}
                ${dialogAction === 'reject' ? 'bg-red-600 hover:bg-red-700' : ''}
                ${dialogAction === 'counter' ? 'bg-blue-600 hover:bg-blue-700' : ''}
                text-white transition-colors
              `}
            >
              {dialogAction === 'accept' && 'Accept Offer'}
              {dialogAction === 'reject' && 'Reject Offer'}
              {dialogAction === 'counter' && 'Send Counter Offer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default OffersBidsPage;