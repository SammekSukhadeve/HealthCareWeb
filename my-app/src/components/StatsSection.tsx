import React from 'react';
import { Card, CardContent } from './ui/card';
import { Users, Target, Star, Building } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '50,000+',
    label: 'Registered Users',
    description: 'Active users trust our platform'
  },
  {
    icon: Target,
    value: '96%',
    label: 'AI Accuracy',
    description: 'Precise healthcare recommendations'
  },
  {
    icon: Star,
    value: '4.9/5',
    label: 'User Rating',
    description: 'Average satisfaction score'
  },
  {
    icon: Building,
    value: '1,200+',
    label: 'Partner Hospitals',
    description: 'Healthcare facilities in our network'
  }
];

export function StatsSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-xl text-muted-foreground">
            Our platform continues to grow with the trust of our users
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-lg font-medium mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}