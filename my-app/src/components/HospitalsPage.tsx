import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Clock, Users, Bed, Star, Phone, Calendar } from 'lucide-react';

interface Hospital {
  id: string;
  name: string;
  image: string;
  logo: string;
  type: 'government' | 'private' | 'semi-government';
  rating: number;
  reviews: number;
  staff: number;
  beds: number;
  location: string;
  distance: number;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  phone: string;
  specialties: string[];
}

const mockHospitals: Hospital[] = [
  {
    id: '1',
    name: 'City General Hospital',
    image: 'https://images.unsplash.com/photo-1719934398679-d764c1410770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwbW9kZXJufGVufDF8fHx8MTc1NjE0MDEzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    logo: 'CGH',
    type: 'government',
    rating: 4.5,
    reviews: 1250,
    staff: 450,
    beds: 200,
    location: 'Downtown Medical District',
    distance: 2.3,
    isOpen: true,
    openTime: '06:00',
    closeTime: '22:00',
    phone: '+1 (555) 123-4567',
    specialties: ['Cardiology', 'Emergency', 'Surgery']
  },
  {
    id: '2',
    name: 'MediCore Private Hospital',
    image: 'https://images.unsplash.com/photo-1719934398679-d764c1410770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwbW9kZXJufGVufDF8fHx8MTc1NjE0MDEzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    logo: 'MCP',
    type: 'private',
    rating: 4.8,
    reviews: 890,
    staff: 320,
    beds: 150,
    location: 'Health Park Avenue',
    distance: 3.7,
    isOpen: true,
    openTime: '24/7',
    closeTime: '24/7',
    phone: '+1 (555) 234-5678',
    specialties: ['Oncology', 'Neurology', 'Pediatrics']
  },
  {
    id: '3',
    name: 'Community Care Center',
    image: 'https://images.unsplash.com/photo-1719934398679-d764c1410770?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMGJ1aWxkaW5nJTIwbW9kZXJufGVufDF8fHx8MTc1NjE0MDEzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    logo: 'CCC',
    type: 'semi-government',
    rating: 4.2,
    reviews: 650,
    staff: 180,
    beds: 80,
    location: 'Greenfield District',
    distance: 5.1,
    isOpen: false,
    openTime: '08:00',
    closeTime: '20:00',
    phone: '+1 (555) 345-6789',
    specialties: ['General Medicine', 'Orthopedics']
  }
];

interface HospitalsPageProps {
  onBookAppointment: (hospitalId: string) => void;
}

export function HospitalsPage({ onBookAppointment }: HospitalsPageProps) {
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [ratingFilter, setRatingFilter] = useState<string>('');

  const filteredHospitals = mockHospitals.filter(hospital => {
    if (typeFilter && hospital.type !== typeFilter) return false;
    if (ratingFilter && hospital.rating < parseFloat(ratingFilter)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Hospitals Near You</h1>
          <p className="text-muted-foreground mb-6">
            Found {filteredHospitals.length} hospitals in your area
          </p>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Hospital Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                <SelectItem value="government">Government</SelectItem>
                <SelectItem value="private">Private</SelectItem>
                <SelectItem value="semi-government">Semi-Government</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Minimum Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Any Rating</SelectItem>
                <SelectItem value="4.5">4.5+ Stars</SelectItem>
                <SelectItem value="4.0">4.0+ Stars</SelectItem>
                <SelectItem value="3.5">3.5+ Stars</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Hospital Cards */}
        <div className="space-y-6">
          {filteredHospitals.map((hospital) => (
            <Card key={hospital.id} className="overflow-hidden">
              <div className="grid md:grid-cols-3 gap-0">
                {/* Hospital Image */}
                <div className="relative h-64 md:h-auto">
                  <ImageWithFallback
                    src={hospital.image}
                    alt={hospital.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center font-bold text-lg">
                    {hospital.logo}
                  </div>
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                    hospital.isOpen 
                      ? 'bg-green-500 text-white' 
                      : 'bg-red-500 text-white'
                  }`}>
                    {hospital.isOpen ? 'Open' : 'Closed'}
                  </div>
                </div>

                {/* Hospital Details */}
                <div className="md:col-span-2 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <CardTitle className="text-2xl mb-2">{hospital.name}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {hospital.location} • {hospital.distance} km
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {hospital.phone}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="font-medium">{hospital.rating}</span>
                          <span className="text-muted-foreground ml-1">({hospital.reviews} reviews)</span>
                        </div>
                        <Badge variant={
                          hospital.type === 'government' ? 'secondary' : 
                          hospital.type === 'private' ? 'default' : 'outline'
                        }>
                          {hospital.type === 'government' ? 'Government' : 
                           hospital.type === 'private' ? 'Private' : 'Semi-Government'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Hospital Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{hospital.staff}</div>
                        <div className="text-sm text-muted-foreground">Staff</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bed className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{hospital.beds}</div>
                        <div className="text-sm text-muted-foreground">Beds</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">
                          {hospital.openTime === '24/7' ? '24/7' : `${hospital.openTime} - ${hospital.closeTime}`}
                        </div>
                        <div className="text-sm text-muted-foreground">Hours</div>
                      </div>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="mb-4">
                    <div className="text-sm text-muted-foreground mb-2">Specialties:</div>
                    <div className="flex flex-wrap gap-2">
                      {hospital.specialties.map((specialty, index) => (
                        <Badge key={index} variant="outline">{specialty}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Book Appointment Button */}
                  <Button 
                    onClick={() => onBookAppointment(hospital.id)}
                    className="w-full md:w-auto"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}