import React from 'react';
import { Card, CardContent } from './ui/card';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Johnson',
    role: 'Patient',
    content: 'MediCare helped me find the perfect specialist for my condition. The AI recommendations were spot-on!',
    rating: 5,
    avatar: 'SJ'
  },
  {
    name: 'Dr. Michael Chen',
    role: 'Cardiologist',
    content: 'As a healthcare provider, I appreciate how MediCare connects me with patients who need my expertise.',
    rating: 5,
    avatar: 'MC'
  },
  {
    name: 'Emily Davis',
    role: 'Mother of 2',
    content: 'Finding pediatricians for my children has never been easier. The booking system is so convenient!',
    rating: 5,
    avatar: 'ED'
  },
  {
    name: 'Dr. Patel',
    role: 'City Hospital',
    content: 'MediCare has significantly improved our patient flow and appointment management system.',
    rating: 5,
    avatar: 'DP'
  },
  {
    name: 'John Smith',
    role: 'Senior Citizen',
    content: 'The 24/7 support and easy-to-use interface make healthcare accessible for people like me.',
    rating: 5,
    avatar: 'JS'
  },
  {
    name: 'Dr. Lisa Wang',
    role: 'General Practitioner',
    content: 'The platform has streamlined my practice and helped me reach more patients in need.',
    rating: 5,
    avatar: 'LW'
  }
];

export function ReviewsSection() {
  return (
    <section className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        <div className="text-center">
          <h2 className="text-3xl lg:text-4xl mb-4">
            What Our Community Says
          </h2>
          <p className="text-xl text-muted-foreground">
            Real feedback from patients and healthcare providers
          </p>
        </div>
      </div>
      
      <div className="relative">
        <div className="flex animate-reviews-scroll space-x-6">
          {[...reviews, ...reviews].map((review, index) => (
            <Card key={index} className="flex-shrink-0 w-80 bg-background shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mr-4">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="font-medium">{review.name}</div>
                    <div className="text-sm text-muted-foreground">{review.role}</div>
                  </div>
                </div>
                
                <div className="flex items-center mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/20" />
                  <p className="text-muted-foreground pl-6">{review.content}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes reviews-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-reviews-scroll {
          animation: reviews-scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
}