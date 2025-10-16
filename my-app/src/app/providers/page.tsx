"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  MapPin,
  Clock,
  Star,
  Users,
  Phone,
  Heart,
  Brain,
  Stethoscope,
  Pill,
  Calendar,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";

interface HealthcareProvider {
  id: string;
  name: string;
  type: "hospital" | "doctor" | "clinic" | "pharmacy";
  specialties: string[];
  address: string;
  area: string;
  latitude: number;
  longitude: number;
  contact: string;
  opening_hours: string;
  is_24hr: boolean;
  rating: number;
  notes: string;
}

const ProvidersPage: React.FC = () => {
  const [healthcareData, setHealthcareData] = useState<HealthcareProvider[]>([]);
  const router = useRouter();

  const handleBack = () => router.push("/");

  useEffect(() => {
    // Load healthcare data
    const loadData = async () => {
      try {
        const response = await fetch("/Hdata.json");
        const data = await response.json();
        setHealthcareData(data);
      } catch (error) {
        console.error("Error loading healthcare data:", error);
      }
    };
    loadData();
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "doctor":
        return <Stethoscope className="w-4 h-4" />;
      case "hospital":
        return <Heart className="w-4 h-4" />;
      case "clinic":
        return <Users className="w-4 h-4" />;
      case "pharmacy":
        return <Pill className="w-4 h-4" />;
      default:
        return <Heart className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "doctor":
        return "bg-blue-500/10 text-blue-600 border-blue-200";
      case "hospital":
        return "bg-red-500/10 text-red-600 border-red-200";
      case "clinic":
        return "bg-green-500/10 text-green-600 border-green-200";
      case "pharmacy":
        return "bg-purple-500/10 text-purple-600 border-purple-200";
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Header */}
      <div className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              className="hover:bg-accent/50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Heart className="w-6 h-6 text-primary" />
              <h1 className="text-2xl">Healthcare Providers</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl">All Providers</h2>
            <Badge variant="secondary">
              {healthcareData.length} providers
            </Badge>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {healthcareData.map((provider) => (
              <Card
                key={provider.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Badge className={getTypeColor(provider.type)}>
                        {getTypeIcon(provider.type)}
                        <span className="ml-1 capitalize">
                          {provider.type}
                        </span>
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold">
                        {provider.name}
                      </h3>
                      {provider.specialties.length > 0 && (
                        <p className="text-primary capitalize">
                          {provider.specialties[0]}
                        </p>
                      )}
                    </div>

                    <p className="text-muted-foreground">
                      {provider.notes || "No description available"}
                    </p>

                    <div className="grid grid-cols-1 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span>{provider.rating} rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span>{provider.area}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{provider.contact || "N/A"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-green-600">
                          {provider.is_24hr
                            ? "Open 24/7"
                            : provider.opening_hours || "Check availability"}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground">
                      {provider.address}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 mt-4">
                    <Button size="sm">
                      Book Now
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProvidersPage;
