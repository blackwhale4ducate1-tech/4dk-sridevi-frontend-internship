'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  text: string;
  verified: boolean;
}

interface ProductDetailsProps {
  description: string;
  specifications: Record<string, string>;
  reviews?: Review[];
}

const SAMPLE_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Sarah M.',
    rating: 5,
    date: '2 weeks ago',
    title: 'Excellent quality!',
    text: 'Absolutely love this product. The quality is amazing and it arrived super fast. Would definitely recommend!',
    verified: true,
  },
  {
    id: '2',
    author: 'John D.',
    rating: 4,
    date: '1 month ago',
    title: 'Great product, minor issue',
    text: 'Product is great but the color was slightly different from the picture. Still very happy with my purchase.',
    verified: true,
  },
  {
    id: '3',
    author: 'Emma L.',
    rating: 5,
    date: '1 month ago',
    title: 'Perfect fit and quality',
    text: 'This is exactly what I was looking for. Great customer service and fast delivery.',
    verified: true,
  },
];

export function ProductDetails({
  description,
  specifications,
  reviews = SAMPLE_REVIEWS,
}: ProductDetailsProps) {
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>(
    'description'
  );

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex border-b border-slate-200 mb-8">
        {(['description', 'specs', 'reviews'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-6 py-4 font-semibold text-sm transition-all duration-200 border-b-2 border-transparent -mb-[2px]',
              activeTab === tab
                ? 'text-blue-600 border-blue-600'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab === 'description' && 'Description'}
            {tab === 'specs' && 'Specifications'}
            {tab === 'reviews' && `Reviews (${reviews.length})`}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="space-y-4">
            <p className="text-foreground leading-relaxed">{description}</p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-6">
              <h3 className="font-semibold text-foreground mb-3">
                Why Choose This Product?
              </h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Premium quality materials
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Carefully crafted design
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Long-lasting durability
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-600">✓</span> Eco-friendly production
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Specifications Tab */}
        {activeTab === 'specs' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(specifications).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg"
                >
                  <span className="font-semibold text-foreground min-w-fit">
                    {key}:
                  </span>
                  <span className="text-muted-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            {/* Rating Summary */}
            <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-lg">
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground">4.7</div>
                <div className="flex items-center justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={cn(
                        'fill-current',
                        i < 5 ? 'text-yellow-400' : 'text-gray-300'
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Based on {reviews.length} reviews
                </p>
              </div>

              {/* Rating Bars */}
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = reviews.filter((r) => r.rating === rating).length;
                  const percentage = (count / reviews.length) * 100;
                  return (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground w-8">
                        {rating}★
                      </span>
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400 transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border border-slate-200 rounded-lg p-6"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {review.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              className={cn(
                                'fill-current',
                                i < review.rating
                                  ? 'text-yellow-400'
                                  : 'text-gray-300'
                              )}
                            />
                          ))}
                        </div>
                        {review.verified && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {review.date}
                    </span>
                  </div>
                  <p className="text-foreground text-sm mb-3">{review.text}</p>
                  <p className="text-xs text-muted-foreground">
                    by {review.author}
                  </p>
                </div>
              ))}
            </div>

            {/* Write Review Button */}
            <button className="w-full py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              Write a Review
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
