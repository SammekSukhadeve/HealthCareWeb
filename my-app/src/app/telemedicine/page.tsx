"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ChevronLeft,
  Video,
  Phone,
  MessageSquare,
  Calendar,
  Clock,
  Star,
  Users,
  Monitor,
  Wifi,
  CheckCircle,
  Play,
  Pause,
  Mic,
  MicOff,
  VideoOff,
  Settings,
  Share2,
  Shield,
} from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: string;
  nextAvailable: string;
  consultationFee: string;
  avatar: string;
  isOnline: boolean;
  languages: string[];
}

interface Consultation {
  id: string;
  doctor: string;
  date: string;
  time: string;
  type: "video" | "audio" | "chat";
  status: "upcoming" | "completed" | "cancelled";
  duration: string;
}

const doctors: Doctor[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "General Medicine",
    rating: 4.9,
    experience: "15 years",
    nextAvailable: "Available now",
    consultationFee: "$75",
    avatar: "👩‍⚕️",
    isOnline: true,
    languages: ["English", "Spanish"],
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    rating: 4.8,
    experience: "12 years",
    nextAvailable: "Available in 30 min",
    consultationFee: "$120",
    avatar: "👨‍⚕️",
    isOnline: true,
    languages: ["English", "Mandarin"],
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    specialty: "Dermatology",
    rating: 4.7,
    experience: "8 years",
    nextAvailable: "Tomorrow 9:00 AM",
    consultationFee: "$95",
    avatar: "👩‍⚕️",
    isOnline: false,
    languages: ["English", "Spanish"],
  },
];

const recentConsultations: Consultation[] = [
  {
    id: "1",
    doctor: "Dr. Sarah Johnson",
    date: "2024-03-15",
    time: "10:00 AM",
    type: "video",
    status: "completed",
    duration: "25 min",
  },
  {
    id: "2",
    doctor: "Dr. Michael Chen",
    date: "2024-03-20",
    time: "2:00 PM",
    type: "video",
    status: "upcoming",
    duration: "30 min",
  },
];

const TelemedicinePage: React.FC = () => {
  const router = useRouter();
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [consultationType, setConsultationType] = useState<
    "video" | "audio" | "chat"
  >("video");
  const [isInCall, setIsInCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  const handleStartConsultation = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsInCall(true);
  };

  const handleEndCall = () => {
    setIsInCall(false);
    setSelectedDoctor(null);
  };

  const getConsultationIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />;
      case "audio":
        return <Phone className="w-4 h-4" />;
      case "chat":
        return <MessageSquare className="w-4 h-4" />;
      default:
        return <Video className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "upcoming":
        return "bg-blue-100 text-blue-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  // Video Call Interface
  if (isInCall && selectedDoctor) {
    return (
      <div className="fixed inset-0 bg-black z-50">
        {/* Video Call UI */}
        <div className="relative h-full flex flex-col">
          {/* Main Video Area */}
          <div className="flex-1 relative">
            {/* Doctor's Video */}
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-6xl mx-auto mb-4">
                  {selectedDoctor.avatar}
                </div>
                <h3 className="text-xl mb-2">{selectedDoctor.name}</h3>
                <p className="text-gray-300">{selectedDoctor.specialty}</p>
              </div>
            </div>

            {/* User's Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-lg overflow-hidden border-2 border-white/20">
              <div className="w-full h-full bg-gray-700 flex items-center justify-center text-white">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-2xl mx-auto mb-2">
                    👤
                  </div>
                  <p className="text-sm">You</p>
                </div>
              </div>
            </div>

            {/* Call Duration */}
            <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              12:34
            </div>

            {/* Connection Status */}
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500/80 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              Good Connection
            </div>
          </div>

          {/* Call Controls */}
          <div className="bg-black/80 p-6">
            <div className="flex items-center justify-center gap-4">
              <Button
                variant={isMuted ? "destructive" : "secondary"}
                size="lg"
                className="rounded-full w-14 h-14"
                onClick={() => setIsMuted(!isMuted)}
              >
                {isMuted ? (
                  <MicOff className="w-6 h-6" />
                ) : (
                  <Mic className="w-6 h-6" />
                )}
              </Button>

              <Button
                variant={isVideoOff ? "destructive" : "secondary"}
                size="lg"
                className="rounded-full w-14 h-14"
                onClick={() => setIsVideoOff(!isVideoOff)}
              >
                {isVideoOff ? (
                  <VideoOff className="w-6 h-6" />
                ) : (
                  <Video className="w-6 h-6" />
                )}
              </Button>

              <Button
                variant="destructive"
                size="lg"
                className="rounded-full w-16 h-16"
                onClick={handleEndCall}
              >
                <Phone className="w-6 h-6 rotate-135" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="rounded-full w-14 h-14"
              >
                <MessageSquare className="w-6 h-6" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                className="rounded-full w-14 h-14"
              >
                <Settings className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-background to-blue-50 dark:from-background dark:via-background dark:to-purple-950/20">
      {/* Header */}
      <div className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="hover:bg-accent/50"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Users className="w-6 h-6 text-purple-600" />
              <h1 className="text-2xl">Telemedicine</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Video className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">12</p>
                  <p className="text-sm text-muted-foreground">
                    Total Consultations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-sm text-muted-foreground">
                    Upcoming Sessions
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">98%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="doctors" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="doctors">Available Doctors</TabsTrigger>
            <TabsTrigger value="consultations">My Consultations</TabsTrigger>
            <TabsTrigger value="instant">Instant Consult</TabsTrigger>
          </TabsList>

          <TabsContent value="doctors" className="space-y-6">
            {/* Consultation Type Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Select Consultation Type</h3>
                  <div className="flex gap-4">
                    <Button
                      variant={
                        consultationType === "video" ? "default" : "outline"
                      }
                      onClick={() => setConsultationType("video")}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Video Call
                    </Button>
                    <Button
                      variant={
                        consultationType === "audio" ? "default" : "outline"
                      }
                      onClick={() => setConsultationType("audio")}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Audio Call
                    </Button>
                    <Button
                      variant={
                        consultationType === "chat" ? "default" : "outline"
                      }
                      onClick={() => setConsultationType("chat")}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Available Doctors */}
            <div className="space-y-4">
              {doctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="relative">
                          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-2xl">
                            {doctor.avatar}
                          </div>
                          {doctor.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full"></div>
                            </div>
                          )}
                        </div>
                        <div className="space-y-2">
                          <div>
                            <h3 className="font-semibold">{doctor.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {doctor.specialty}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span>{doctor.rating}</span>
                            </div>
                            <span>{doctor.experience} experience</span>
                          </div>
                          <div className="flex gap-1">
                            {doctor.languages.map((lang, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs"
                              >
                                {lang}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div>
                          <p className="font-semibold text-lg">
                            {doctor.consultationFee}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            per consultation
                          </p>
                        </div>
                        <Badge
                          variant={doctor.isOnline ? "default" : "secondary"}
                          className="mb-2"
                        >
                          {doctor.nextAvailable}
                        </Badge>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleStartConsultation(doctor)}
                            disabled={!doctor.isOnline}
                          >
                            {getConsultationIcon(consultationType)}
                            <span className="ml-2">Start Now</span>
                          </Button>
                          <Button variant="outline" size="sm">
                            Schedule
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="consultations" className="space-y-6">
            {/* Recent Consultations */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Recent Consultations</h3>
              {recentConsultations.map((consultation) => (
                <Card key={consultation.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                          {getConsultationIcon(consultation.type)}
                        </div>
                        <div>
                          <h4 className="font-medium">{consultation.doctor}</h4>
                          <p className="text-sm text-muted-foreground">
                            {consultation.date} at {consultation.time}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge
                          variant="outline"
                          className={getStatusColor(consultation.status)}
                        >
                          {consultation.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          {consultation.duration}
                        </span>
                        {consultation.status === "upcoming" && (
                          <Button size="sm">Join Call</Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="instant" className="space-y-6">
            {/* Instant Consultation */}
            <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-orange-600" />
                  Get Instant Medical Advice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Connect with an available doctor right now for immediate
                  consultation.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">
                      Briefly describe your concern
                    </label>
                    <Textarea
                      placeholder="Tell us about your symptoms or health concern..."
                      rows={3}
                    />
                  </div>
                  <Button size="lg" className="w-full">
                    <Video className="w-5 h-5 mr-2" />
                    Connect with Available Doctor
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Quick Response</h4>
                  <p className="text-sm text-muted-foreground">
                    Average wait time: 2 minutes
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Secure & Private</h4>
                  <p className="text-sm text-muted-foreground">
                    End-to-end encrypted calls
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <h4 className="font-medium mb-1">Licensed Doctors</h4>
                  <p className="text-sm text-muted-foreground">
                    Board-certified physicians
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
export default TelemedicinePage;
