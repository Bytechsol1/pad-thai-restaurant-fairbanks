import React, { useState } from 'react';
import { BUSINESS_INFO, MOCK_REVIEWS } from '../constants';
import { Star, Map, Phone, Clock, CreditCard, User, MessageSquare } from 'lucide-react';
import { Review } from '../types';

const InfoReviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [newReview, setNewReview] = useState({ rating: 5, text: '', author: '' });
  const [submitted, setSubmitted] = useState(false);

  // Calculate Average Rating
  const averageRating = (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.text.trim() || !newReview.author.trim()) return;

    const reviewToAdd: Review = {
      id: Date.now().toString(),
      author: newReview.author,
      rating: newReview.rating,
      text: newReview.text,
      date: "Just now"
    };

    setReviews([reviewToAdd, ...reviews]);
    setSubmitted(true);
    setNewReview({ rating: 5, text: '', author: '' });
    
    // Reset submitted message after 3 seconds so they can see their review
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Info Column */}
        <div>
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Visit Us</h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                <Map className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Location</h4>
                <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                <p className="text-gray-600">{BUSINESS_INFO.cityStateZip}</p>
                <a href="#" className="text-brand-orange font-medium text-sm mt-2 inline-block hover:underline">Get Directions &rarr;</a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Contact</h4>
                <p className="text-gray-600 text-lg">{BUSINESS_INFO.phone}</p>
                <p className="text-sm text-gray-500 mt-1">Call for reservations or takeout</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Opening Hours</h4>
                <p className="text-gray-600 whitespace-pre-line">{BUSINESS_INFO.hours.weekdays}</p>
                <p className="text-gray-600 whitespace-pre-line">{BUSINESS_INFO.hours.sunday}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Payment Methods</h4>
                <div className="flex gap-2 mt-2">
                   {['Visa', 'Mastercard', 'Amex', 'Cash'].map(card => (
                     <span key={card} className="text-xs bg-gray-100 px-2 py-1 rounded border border-gray-200 text-gray-600">{card}</span>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Column */}
        <div id="reviews" className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-gray-900">Customer Reviews</h2>
              <p className="text-gray-500">See what our guests are saying</p>
            </div>
            <div className="text-center bg-white px-4 py-2 rounded-lg shadow-sm">
               <div className="text-2xl font-bold text-brand-orange flex items-center gap-1">
                 {averageRating} <Star className="w-5 h-5 fill-current" />
               </div>
               <div className="text-xs text-gray-400">{reviews.length} Reviews</div>
            </div>
          </div>

          {/* Review List - Scrollable area */}
          <div className="space-y-4 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <div className="bg-brand-cream p-2 rounded-full">
                      <User className="w-4 h-4 text-brand-orange" />
                    </div>
                    <span className="font-bold text-gray-800">{review.author}</span>
                  </div>
                  <span className="text-xs text-gray-400">{review.date}</span>
                </div>
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-brand-orange" />
              Write a Review
            </h3>
            
            {submitted ? (
              <div className="bg-green-100 text-green-800 p-4 rounded-xl text-center animate-pulse">
                <p className="font-bold">Thanks for your feedback!</p>
                <p className="text-sm">Your review has been posted.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-brand-orange focus:ring focus:ring-brand-orange/50 p-2 text-sm border"
                        placeholder="John Doe"
                        value={newReview.author}
                        onChange={(e) => setNewReview({...newReview, author: e.target.value})}
                      />
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Rating</label>
                       <div className="flex gap-1">
                          {[1,2,3,4,5].map(star => (
                            <button 
                              key={star} 
                              type="button" 
                              onClick={() => setNewReview({...newReview, rating: star})}
                              className={`p-1 transition-transform hover:scale-110 focus:outline-none ${newReview.rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                            >
                              <Star className={`w-6 h-6 ${newReview.rating >= star ? 'fill-current' : ''}`} />
                            </button>
                          ))}
                       </div>
                    </div>
                 </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Review</label>
                  <textarea 
                    rows={3}
                    className="w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-brand-orange focus:ring focus:ring-brand-orange/50 p-3 text-sm border"
                    placeholder="How was the food? How was the service?"
                    value={newReview.text}
                    onChange={(e) => setNewReview({...newReview, text: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-dark text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl">
                  Post Review
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default InfoReviews;
