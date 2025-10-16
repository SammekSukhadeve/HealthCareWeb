"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  ChevronLeft,
  Phone,
  MapPin,
  Clock,
  AlertTriangle,
  Heart,
  Ambulance,
  Hospital,
  Navigation,
  Shield,
  Activity,
  User,
  Calendar,
  Star,
  CheckCircle,
  AlertCircle,
  Timer,
  Search,
} from "lucide-react";

interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  type: "ambulance" | "hospital" | "poison" | "police" | "fire";
  description: string;
  available24h: boolean;
}

interface NearbyFacility {
  id: string;
  name: string;
  type: "hospital" | "urgent-care" | "clinic";
  distance: string;
  eta: string;
  rating: number;
  phone: string;
  address: string;
  services: string[];
  currentWaitTime: string;
  emergencyCapable: boolean;
}

interface SymptomChecker {
  category: string;
  symptoms: string[];
  urgencyLevel: "low" | "medium" | "high" | "critical";
  recommendation: string;
}

const emergencyContacts: EmergencyContact[] = [
  {
    id: "1",
    name: "Emergency Services",
    number: "911",
    type: "ambulance",
    description: "Life-threatening emergencies",
    available24h: true,
  },
  {
    id: "2",
    name: "Poison Control",
    number: "1-800-222-1222",
    type: "poison",
    description: "Poisoning emergencies",
    available24h: true,
  },
  {
    id: "3",
    name: "Crisis Hotline",
    number: "988",
    type: "hospital",
    description: "Mental health crisis",
    available24h: true,
  },
];

const nearbyFacilities: NearbyFacility[] = [
  {
    id: "1",
    name: "MediCare Emergency Hospital",
    type: "hospital",
    distance: "0.8 km",
    eta: "3 min",
    rating: 4.8,
    phone: "+1 (555) 123-4567",
    address: "123 Emergency Ave",
    services: ["Emergency Room", "Trauma Center", "ICU", "Surgery"],
    currentWaitTime: "15 min",
    emergencyCapable: true,
  },
  {
    id: "2",
    name: "QuickCare Urgent Center",
    type: "urgent-care",
    distance: "1.2 km",
    eta: "5 min",
    rating: 4.6,
    phone: "+1 (555) 234-5678",
    address: "456 Urgent St",
    services: ["Urgent Care", "X-Ray", "Minor Procedures"],
    currentWaitTime: "25 min",
    emergencyCapable: false,
  },
  {
    id: "3",
    name: "City General Hospital",
    type: "hospital",
    distance: "2.1 km",
    eta: "8 min",
    rating: 4.7,
    phone: "+1 (555) 345-6789",
    address: "789 Medical Blvd",
    services: ["Emergency Room", "Cardiac Care", "Stroke Center"],
    currentWaitTime: "20 min",
    emergencyCapable: true,
  },
];

const symptomCategories: SymptomChecker[] = [
  {
    category: "Chest Pain",
    symptoms: [
      "Severe chest pain",
      "Difficulty breathing",
      "Pain radiating to arm",
    ],
    urgencyLevel: "critical",
    recommendation: "Call 911 immediately",
  },
  {
    category: "Severe Bleeding",
    symptoms: ["Uncontrolled bleeding", "Deep cuts", "Heavy blood loss"],
    urgencyLevel: "critical",
    recommendation: "Call 911 and apply pressure",
  },
  {
    category: "High Fever",
    symptoms: ["Fever over 103°F", "Confusion", "Severe headache"],
    urgencyLevel: "high",
    recommendation: "Seek immediate medical attention",
  },
  {
    category: "Minor Injury",
    symptoms: ["Small cuts", "Bruising", "Minor sprains"],
    urgencyLevel: "low",
    recommendation: "Visit urgent care or clinic",
  },
];

const EmergencyCarePage: React.FC = () => {
  const router = useRouter();
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");
  const [isEmergencyCall, setIsEmergencyCall] = useState(false);

  const handleEmergencyCall = (number: string) => {
    setIsEmergencyCall(true);
    // Simulate calling emergency number
    setTimeout(() => {
      setIsEmergencyCall(false);
      window.open(`tel:${number}`, "_self");
    }, 2000);
  };

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getFacilityIcon = (type: string) => {
    switch (type) {
      case "hospital":
        return <Hospital className="w-4 h-4" />;
      case "urgent-care":
        return <Activity className="w-4 h-4" />;
      case "clinic":
        return <User className="w-4 h-4" />;
      default:
        return <Hospital className="w-4 h-4" />;
    }
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case "ambulance":
        return <Ambulance className="w-4 h-4" />;
      case "hospital":
        return <Hospital className="w-4 h-4" />;
      case "poison":
        return <AlertTriangle className="w-4 h-4" />;
      case "police":
        return <Shield className="w-4 h-4" />;
      case "fire":
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Phone className="w-4 h-4" />;
    }
  };

  if (isEmergencyCall) {
    return (
      <div className="fixed inset-0 bg-red-600 z-50 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Phone className="w-12 h-12" />
          </div>
          <h2 className="text-2xl mb-4">Calling Emergency Services...</h2>
          <p className="text-lg opacity-80">Connecting you now</p>
          <div className="mt-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-background to-orange-50 dark:from-background dark:via-background dark:to-red-950/20">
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
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h1 className="text-2xl">Emergency Care</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Emergency Alert */}
        <Alert className="mb-8 border-red-200 bg-red-50 dark:bg-red-950/20">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 dark:text-red-400">
            <strong>
              If this is a life-threatening emergency, call 911 immediately.
            </strong>{" "}
            This service is not a substitute for emergency medical care.
          </AlertDescription>
        </Alert>

        {/* Quick Emergency Contacts */}
        <Card className="mb-8 border-red-200 bg-gradient-to-br from-red-50 to-white dark:from-red-950/20 dark:to-background">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <Phone className="w-5 h-5" />
              Emergency Contacts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.id}
                  className="flex items-center gap-3 p-4 border border-red-200 rounded-lg bg-white dark:bg-background"
                >
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    {getContactIcon(contact.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{contact.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {contact.description}
                    </p>
                    {contact.available24h && (
                      <Badge variant="secondary" className="text-xs mt-1">
                        24/7 Available
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleEmergencyCall(contact.number)}
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    {contact.number}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="nearby" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="nearby">Nearby Facilities</TabsTrigger>
            <TabsTrigger value="symptoms">Symptom Checker</TabsTrigger>
            <TabsTrigger value="preparation">Emergency Prep</TabsTrigger>
          </TabsList>

          <TabsContent value="nearby" className="space-y-6">
            {/* Location Services */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="w-5 h-5" />
                  Your Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <p className="text-muted-foreground">
                      Current location will help us find the nearest emergency
                      facilities
                    </p>
                  </div>
                  <Button>
                    <Navigation className="w-4 h-4 mr-2" />
                    Enable Location
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Nearby Facilities */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">
                Nearby Emergency Facilities
              </h3>
              {nearbyFacilities.map((facility) => (
                <Card
                  key={facility.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          {getFacilityIcon(facility.type)}
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h4 className="font-semibold">{facility.name}</h4>
                            {facility.emergencyCapable && (
                              <Badge variant="destructive" className="text-xs">
                                Emergency Capable
                              </Badge>
                            )}
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-yellow-500" />
                              <span className="text-sm">{facility.rating}</span>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {facility.address}
                          </p>
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4 text-muted-foreground" />
                              <span>{facility.distance}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Timer className="w-4 h-4 text-muted-foreground" />
                              <span>ETA: {facility.eta}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4 text-muted-foreground" />
                              <span>Wait: {facility.currentWaitTime}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {facility.services
                              .slice(0, 3)
                              .map((service, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {service}
                                </Badge>
                              ))}
                            {facility.services.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{facility.services.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button size="sm">
                          <Navigation className="w-4 h-4 mr-1" />
                          Directions
                        </Button>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="symptoms" className="space-y-6">
            {/* Symptom Checker */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Symptom Assessment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  Select your primary symptoms to get guidance on the urgency
                  level and recommended action.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {symptomCategories.map((category, index) => (
                    <Card
                      key={index}
                      className={`cursor-pointer border-2 transition-colors ${
                        selectedSymptom === category.category
                          ? "border-primary"
                          : "border-border"
                      }`}
                      onClick={() => setSelectedSymptom(category.category)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              category.urgencyLevel === "critical"
                                ? "bg-red-100"
                                : category.urgencyLevel === "high"
                                ? "bg-orange-100"
                                : category.urgencyLevel === "medium"
                                ? "bg-yellow-100"
                                : "bg-green-100"
                            }`}
                          >
                            <AlertCircle
                              className={`w-5 h-5 ${
                                category.urgencyLevel === "critical"
                                  ? "text-red-600"
                                  : category.urgencyLevel === "high"
                                  ? "text-orange-600"
                                  : category.urgencyLevel === "medium"
                                  ? "text-yellow-600"
                                  : "text-green-600"
                              }`}
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium mb-2">
                              {category.category}
                            </h4>
                            <Badge
                              className={getUrgencyColor(category.urgencyLevel)}
                              variant="outline"
                            >
                              {category.urgencyLevel} urgency
                            </Badge>
                            <ul className="text-xs text-muted-foreground mt-2">
                              {category.symptoms
                                .slice(0, 2)
                                .map((symptom, idx) => (
                                  <li key={idx}>• {symptom}</li>
                                ))}
                            </ul>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {selectedSymptom && (
                  <Card className="border-primary bg-primary/5">
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <h4 className="font-medium">Assessment Result</h4>
                        {(() => {
                          const selected = symptomCategories.find(
                            (c) => c.category === selectedSymptom
                          );
                          if (!selected) return null;
                          return (
                            <>
                              <Badge
                                className={getUrgencyColor(
                                  selected.urgencyLevel
                                )}
                              >
                                {selected.urgencyLevel.toUpperCase()} URGENCY
                              </Badge>
                              <p className="text-sm">
                                {selected.recommendation}
                              </p>
                              {selected.urgencyLevel === "critical" && (
                                <Button
                                  variant="destructive"
                                  className="w-full"
                                  onClick={() => handleEmergencyCall("911")}
                                >
                                  <Phone className="w-4 h-4 mr-2" />
                                  Call 911 Now
                                </Button>
                              )}
                            </>
                          );
                        })()}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preparation" className="space-y-6">
            {/* Emergency Preparation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Emergency Kit Checklist
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    "First aid supplies",
                    "Emergency medications",
                    "Flashlight and batteries",
                    "Emergency contact list",
                    "Important documents",
                    "Water and non-perishable food",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Emergency Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Keep these contacts easily accessible:
                  </p>
                  {[
                    "Family members",
                    "Primary care doctor",
                    "Insurance provider",
                    "Local emergency services",
                    "Workplace emergency contact",
                    "Pharmacy",
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-blue-600" />
                      <span className="text-sm">{contact}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Medical Information Card */}
            <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
                  <Heart className="w-5 h-5" />
                  Important Medical Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-orange-800 dark:text-orange-300">
                  Make sure to have your medical information readily available:
                  allergies, current medications, medical conditions, blood
                  type, and emergency contacts. Consider wearing a medical alert
                  bracelet if you have serious medical conditions.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
export default EmergencyCarePage;
