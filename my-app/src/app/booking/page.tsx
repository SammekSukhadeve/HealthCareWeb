"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Stethoscope,
  CheckCircle,
  ArrowRight,
  Star,
  RefreshCw,
} from "lucide-react";

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  doctor?: string;
}

interface Provider {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  image: string;
  distance: string;
  nextAvailable: string;
}

const timeSlots: TimeSlot[] = [
  { id: "1", time: "09:00 AM", available: true, doctor: "Dr. Smith" },
  { id: "2", time: "09:30 AM", available: false },
  { id: "3", time: "10:00 AM", available: true, doctor: "Dr. Johnson" },
  { id: "4", time: "10:30 AM", available: true, doctor: "Dr. Smith" },
  { id: "5", time: "11:00 AM", available: false },
  { id: "6", time: "11:30 AM", available: true, doctor: "Dr. Wilson" },
  { id: "7", time: "02:00 PM", available: true, doctor: "Dr. Brown" },
  { id: "8", time: "02:30 PM", available: true, doctor: "Dr. Johnson" },
  { id: "9", time: "03:00 PM", available: false },
  { id: "10", time: "03:30 PM", available: true, doctor: "Dr. Smith" },
];

const providers: Provider[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "General Medicine",
    rating: 4.9,
    image: "👩‍⚕️",
    distance: "0.5 km",
    nextAvailable: "Today 10:00 AM",
  },
  {
    id: "2",
    name: "Dr. Michael Smith",
    specialty: "Cardiology",
    rating: 4.8,
    image: "👨‍⚕️",
    distance: "1.2 km",
    nextAvailable: "Today 09:00 AM",
  },
  {
    id: "3",
    name: "Dr. Emily Wilson",
    specialty: "Dermatology",
    rating: 4.7,
    image: "👩‍⚕️",
    distance: "2.1 km",
    nextAvailable: "Today 11:30 AM",
  },
];

const InstantBookingPage: React.FC = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("");
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("");
  const [bookingStep, setBookingStep] = useState<
    "search" | "select" | "confirm" | "success"
  >("search");
  const [patientNotes, setPatientNotes] = useState("");

  const handleQuickBook = (providerId: string) => {
    setSelectedProvider(providerId);
    setBookingStep("select");
  };

  const handleConfirmBooking = () => {
    setBookingStep("success");
  };

  const handleBackToSearch = () => {
    setBookingStep("search");
    setSelectedProvider("");
    setSelectedTimeSlot("");
  };

  if (bookingStep === "success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-emerald-50 dark:from-background dark:via-background dark:to-green-950/20 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4 text-center border-green-200 bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl mb-4 text-green-800 dark:text-green-400">
              Booking Confirmed!
            </h2>
            <p className="text-muted-foreground mb-6">
              Your appointment has been successfully scheduled. Youll receive a
              confirmation email shortly.
            </p>
            <div className="space-y-2 mb-6 text-sm">
              <div className="flex justify-between">
                <span>Doctor:</span>
                <span>Dr. Sarah Johnson</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span>Today</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span>
                  {timeSlots.find((slot) => slot.id === selectedTimeSlot)?.time}
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Button onClick={() => router.push("/")} className="w-full">
                Back to Home
              </Button>
              <Button
                variant="outline"
                onClick={handleBackToSearch}
                className="w-full"
              >
                Book Another Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-background to-cyan-50 dark:from-background dark:via-background dark:to-blue-950/20">
      {/* Header */}
      <div className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={
                bookingStep === "search"
                  ? () => router.push("/")
                  : handleBackToSearch
              }
              className="hover:bg-accent/50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              {bookingStep === "search" ? "Back" : "Back to Search"}
            </Button>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-6 h-6 text-blue-600" />
              <h1 className="text-2xl">Instant Booking</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Step */}
        {bookingStep === "search" && (
          <div className="space-y-8">
            {/* Quick Search */}
            <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-blue-600" />
                  Quick Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Select
                    value={selectedSpecialty}
                    onValueChange={setSelectedSpecialty}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select Specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Medicine</SelectItem>
                      <SelectItem value="cardiology">Cardiology</SelectItem>
                      <SelectItem value="dermatology">Dermatology</SelectItem>
                      <SelectItem value="pediatrics">Pediatrics</SelectItem>
                      <SelectItem value="orthopedics">Orthopedics</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Preferred Time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">
                        Morning (9AM - 12PM)
                      </SelectItem>
                      <SelectItem value="afternoon">
                        Afternoon (12PM - 5PM)
                      </SelectItem>
                      <SelectItem value="evening">
                        Evening (5PM - 8PM)
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">Within 5 km</SelectItem>
                      <SelectItem value="10">Within 10 km</SelectItem>
                      <SelectItem value="25">Within 25 km</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Available Providers */}
            <div className="space-y-4">
              <h2 className="text-xl">Available Providers</h2>
              <div className="grid gap-4">
                {providers.map((provider) => (
                  <Card
                    key={provider.id}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                            {provider.image}
                          </div>
                          <div className="space-y-1">
                            <h3 className="font-semibold">{provider.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {provider.specialty}
                            </p>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Star className="w-3 h-3 text-yellow-500" />
                                <span>{provider.rating}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-muted-foreground" />
                                <span>{provider.distance}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="text-right space-y-2">
                          <Badge
                            variant="secondary"
                            className="bg-green-100 text-green-700"
                          >
                            {provider.nextAvailable}
                          </Badge>
                          <div>
                            <Button
                              onClick={() => handleQuickBook(provider.id)}
                              size="sm"
                            >
                              Quick Book
                              <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Select Time Step */}
        {bookingStep === "select" && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" />
                  Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate as (date: Date | undefined) => void}
                  disabled={(date: Date) => date < new Date()}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            {/* Time Slots */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Available Time Slots
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot.id}
                      variant={
                        selectedTimeSlot === slot.id ? "default" : "outline"
                      }
                      disabled={!slot.available}
                      onClick={() => setSelectedTimeSlot(slot.id)}
                      className={`p-4 h-auto flex flex-col items-center justify-center ${
                        !slot.available ? "opacity-50" : ""
                      }`}
                    >
                      <span className="font-medium">{slot.time}</span>
                      {slot.doctor && (
                        <span className="text-xs text-muted-foreground mt-1">
                          {slot.doctor}
                        </span>
                      )}
                    </Button>
                  ))}
                </div>

                {/* Additional Notes */}
                <div className="space-y-2 mb-6">
                  <label className="text-sm font-medium">
                    Additional Notes (Optional)
                  </label>
                  <Textarea
                    placeholder="Describe your symptoms or reason for visit..."
                    value={patientNotes}
                    onChange={(e) => setPatientNotes(e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  onClick={handleConfirmBooking}
                  disabled={!selectedTimeSlot}
                  className="w-full"
                  size="lg"
                >
                  Confirm Booking
                  <CheckCircle className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstantBookingPage;
