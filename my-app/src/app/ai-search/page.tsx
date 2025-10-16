"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Mic,
  MapPin,
  Filter,
  Clock,
  Star,
  Users,
  Phone,
  ChevronLeft,
  Sparkles,
  Heart,
  Brain,
  Stethoscope,
  Pill,
  Calendar,
  ArrowRight,
  Loader2,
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

interface SearchResult {
  id: string;
  name: string;
  type: "hospital" | "doctor" | "clinic" | "pharmacy";
  specialty?: string;
  rating: number;
  distance: string;
  address: string;
  phone: string;
  availability: string;
  description: string;
  aiMatch: number;
}

interface AIProviderResponse {
  id?: string;
  name?: string;
  providerName?: string;
  type?: string;
  specialties?: string[];
  rating?: number;
  latitude?: number;
  longitude?: number;
  address?: string;
  area?: string;
  contact?: string;
  phone?: string;
  opening_hours?: string;
  is_24hr?: boolean;
  notes?: string;
  description?: string;
  aiMatch?: number;
  score?: number;
}

const mockResults: SearchResult[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    type: "doctor",
    specialty: "Cardiologist",
    rating: 4.9,
    distance: "0.5 km",
    address: "123 Medical Center Dr",
    phone: "+1 (555) 123-4567",
    availability: "Available today",
    description: "Specialist in heart conditions with 15+ years experience",
    aiMatch: 95,
  },
  {
    id: "2",
    name: "MediCare General Hospital",
    type: "hospital",
    rating: 4.7,
    distance: "1.2 km",
    address: "456 Healthcare Ave",
    phone: "+1 (555) 234-5678",
    availability: "Emergency open 24/7",
    description: "Full-service hospital with cardiac emergency unit",
    aiMatch: 90,
  },
  {
    id: "3",
    name: "HeartCare Clinic",
    type: "clinic",
    specialty: "Cardiology",
    rating: 4.8,
    distance: "2.1 km",
    address: "789 Wellness St",
    phone: "+1 (555) 345-6789",
    availability: "Next available: Tomorrow",
    description: "Specialized cardiac clinic with advanced diagnostic tools",
    aiMatch: 88,
  },
];

const recentSearches = [
  "Heart specialist near me",
  "Emergency dental care",
  "Pediatrician with weekend hours",
  "MRI scan centers",
];

const suggestedSearches = [
  "Find cardiologist",
  "Emergency care",
  "General practitioner",
  "Dermatologist",
  "Orthopedic surgeon",
  "Mental health services",
];

const CHAT_WEBHOOK_URL =
  "https://harday33.app.n8n.cloud/webhook/6064921b-20e9-4ed1-a88a-372393e831b4/chat";
const CHAT_ROUTE = "general";

const AISearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [promptText, setPromptText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [locationRange, setLocationRange] = useState("10");
  const [healthcareData, setHealthcareData] = useState<HealthcareProvider[]>(
    []
  );
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Haversine distance (km)
  const haversineKm = (
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ) => {
    const toRad = (v: number) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.asin(Math.sqrt(a)));
  };

  // Local deterministic fallback search & ranking (used when API fails or as baseline)
  const localSearchAndRank = (
    query: string,
    prompt: string,
    loc: { lat: number; lng: number },
    rangeKm: number
  ): SearchResult[] => {
    const q = (query + " " + prompt).toLowerCase();
    const results: SearchResult[] = healthcareData
      .filter((p) => {
        if (selectedFilter !== "all" && p.type !== selectedFilter) return false;
        const dist = haversineKm(loc.lat, loc.lng, p.latitude, p.longitude);
        return dist <= rangeKm;
      })
      .map((p) => {
        const distKm = haversineKm(loc.lat, loc.lng, p.latitude, p.longitude);
        const distStr = `${
          distKm < 1 ? distKm.toFixed(2) : distKm.toFixed(1)
        } km`;
        // basic relevance scoring
        let score = 0;
        const combined = `${p.name} ${p.specialties.join(" ")} ${p.notes} ${
          p.address
        } ${p.area}`.toLowerCase();
        // keyword matches
        q.split(/\s+/).forEach((tok) => {
          if (!tok) return;
          if (combined.includes(tok)) score += 10;
          if (p.specialties.join(" ").toLowerCase().includes(tok)) score += 8;
        });
        // rating and distance adjustments
        score += Math.round(p.rating * 5);
        score += Math.max(
          0,
          Math.floor((rangeKm - Math.min(rangeKm, distKm)) / (rangeKm / 5))
        );
        const aiMatch = Math.min(99, Math.max(20, Math.round(score)));
        return {
          id: p.id,
          name: p.name,
          type: p.type,
          specialty: p.specialties[0],
          rating: p.rating,
          distance: distStr,
          address: p.address,
          phone: p.contact,
          availability: p.is_24hr
            ? "Open 24/7"
            : p.opening_hours || "Check availability",
          description: p.notes || "No description available",
          aiMatch,
        } as SearchResult;
      })
      .sort((a, b) => b.aiMatch - a.aiMatch)
      .slice(0, 50);

    return results.length ? results : mockResults;
  };

  // Try using Gemini; if it fails, fallback to localSearchAndRank
  const analyzeSearchWithAI = async (
    query: string,
    prompt: string,
    loc: { lat: number; lng: number },
    rangeKm: number
  ) => {
    try {
      if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
        // no key -> fallback
        return localSearchAndRank(query, prompt, loc, rangeKm);
      }

      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const datasetSample = healthcareData.slice(0, 100); // avoid huge payload
      const payloadPrompt = `
You are an assistant that matches a user's healthcare need to entries in a provided dataset.
User query: ${query}
User prompt: ${prompt}
Location: lat=${loc.lat}, lng=${loc.lng}
Range (km): ${rangeKm}

Dataset (sample): ${JSON.stringify(datasetSample)}

Return only a valid JSON array of matched providers with fields:
id, name, type, specialties (array), rating, latitude, longitude, address, contact, opening_hours, notes
and a score field (0-100) named aiMatch that indicates match quality.
Do not include any extra text, explanations, or formatting outside the JSON array.
`;

      const result = await model.generateContent(payloadPrompt);
      const response = result.response;
      const textResponse = response.text();

      // Attempt to parse JSON from the model output
      let parsed: AIProviderResponse[] | null = null;
      try {
        // First, try parsing the entire response as JSON
        parsed = JSON.parse(textResponse);
      } catch {
        // If that fails, try extracting JSON array with regex
        const jsonMatch = textResponse.match(/\[[\s\S]*?\]/);
        if (jsonMatch) {
          try {
            parsed = JSON.parse(jsonMatch[0]);
          } catch {
            // parse failed
          }
        }
      }

      if (parsed && Array.isArray(parsed)) {
        // map parsed list to SearchResult
        const mapped: SearchResult[] = parsed.map((p: AIProviderResponse) => {
          const distKm =
            p.latitude && p.longitude
              ? haversineKm(loc.lat, loc.lng, p.latitude, p.longitude)
              : 0;
          return {
            id: p.id || String(Math.random()).slice(2),
            name: p.name || p.providerName || "Unknown",
            type: p.type || "clinic",
            specialty: p.specialties?.[0],
            rating: p.rating || 4.0,
            distance: `${distKm.toFixed(1)} km`,
            address: p.address || p.area || "Unknown",
            phone: p.contact || p.phone || "N/A",
            availability: p.is_24hr
              ? "Open 24/7"
              : p.opening_hours || "Check availability",
            description: p.notes || p.description || "",
            aiMatch: Math.min(
              100,
              Math.max(0, Math.round(p.aiMatch || p.score || 50))
            ),
          } as SearchResult;
        }).sort((a, b) => b.aiMatch - a.aiMatch);
        return mapped.length
          ? mapped
          : localSearchAndRank(query, prompt, loc, rangeKm);
      } else {
        // no valid JSON -> fallback
        return localSearchAndRank(query, prompt, loc, rangeKm);
      }
    } catch (err) {
      console.error("Gemini AI error, falling back to local search:", err);
      return localSearchAndRank(query, prompt, loc, rangeKm);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim() && !promptText.trim()) return;

    setIsSearching(true);

    // ensure we have user location
    const doSearch = async (loc: { lat: number; lng: number }) => {
      const rangeKm = Number(locationRange) || 10;
      // call AI analyzer (with fallback)
      const results = await analyzeSearchWithAI(
        searchQuery,
        promptText,
        loc,
        rangeKm
      );
      setSearchResults(results);
      setIsSearching(false);
    };

    if (userLocation) {
      await doSearch(userLocation);
      return;
    }

    // try geolocation
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(loc);
          localStorage.setItem("userLocation", JSON.stringify(loc));
          await doSearch(loc);
        },
        async (error) => {
          console.warn(
            "Geolocation failed, using default dataset center or fallback:",
            error
          );
          // fallback center (if data exists use first provider location)
          const fallbackLoc =
            healthcareData.length > 0
              ? {
                  lat: healthcareData[0].latitude,
                  lng: healthcareData[0].longitude,
                }
              : { lat: 0, lng: 0 };
          setUserLocation(fallbackLoc);
          await doSearch(fallbackLoc);
        },
        { timeout: 8000 }
      );
    } else {
      // no geolocation -> fallback
      const fallbackLoc =
        healthcareData.length > 0
          ? {
              lat: healthcareData[0].latitude,
              lng: healthcareData[0].longitude,
            }
          : { lat: 0, lng: 0 };
      setUserLocation(fallbackLoc);
      await doSearch(fallbackLoc);
    }
  };

  const handleVoiceSearch = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setTimeout(() => {
        setSearchQuery("Find a heart specialist near me");
        setIsListening(false);
      }, 2000);
    }
  };

  const handleSuggestedSearch = (suggestion: string) => {
    setSearchQuery(suggestion);
  };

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

    // Load user location from localStorage
    const storedLocation = localStorage.getItem("userLocation");
    if (storedLocation) {
      setUserLocation(JSON.parse(storedLocation));
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery || promptText) {
        handleSearch();
      }
    }, 1000);

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, promptText, selectedFilter, locationRange]);

  const router = useRouter();
  const handleBack = () => router.push("/");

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
              <Brain className="w-6 h-6 text-primary" />
              <h1 className="text-2xl">AI-Powered Search</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Search Panel */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Search Section */}
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  AI-Powered Search
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                {/* Quick Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="What healthcare service do you need?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-12"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 ${
                      isListening
                        ? "text-red-500 animate-pulse"
                        : "text-muted-foreground"
                    }`}
                    onClick={handleVoiceSearch}
                  >
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>

                {/* AI Prompt Box */}
                <div className="space-y-3">
                  <label className="text-sm font-medium text-foreground">
                    Describe your symptoms, condition, or healthcare needs
                    <span className="text-muted-foreground ml-1">
                      (optional)
                    </span>
                  </label>
                  <Textarea
                    placeholder="E.g., 'I have chest pain and need to see a cardiologist urgently'"
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    rows={6}
                    className="resize-none min-h-[120px] text-base"
                  />
                </div>

                <Button
                  onClick={handleSearch}
                  className="w-full"
                  disabled={isSearching}
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Searching with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Search with AI
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm">Provider Type</label>
                  <Select
                    value={selectedFilter}
                    onValueChange={setSelectedFilter}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="doctor">Doctors</SelectItem>
                      <SelectItem value="hospital">Hospitals</SelectItem>
                      <SelectItem value="clinic">Clinics</SelectItem>
                      <SelectItem value="pharmacy">Pharmacies</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm">Distance Range</label>
                  <Select
                    value={locationRange}
                    onValueChange={setLocationRange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">Within 5 km</SelectItem>
                      <SelectItem value="10">Within 10 km</SelectItem>
                      <SelectItem value="25">Within 25 km</SelectItem>
                      <SelectItem value="50">Within 50 km</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Recent Searches */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Recent Searches
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {recentSearches.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestedSearch(s)}
                      className="w-full text-left p-2 rounded-lg hover:bg-accent/50 transition-colors text-sm text-muted-foreground hover:text-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {searchResults.length === 0 && !isSearching && (
              <Card>
                <CardHeader>
                  <CardTitle>Suggested Searches</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {suggestedSearches.map((suggestion, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
                        onClick={() => handleSuggestedSearch(suggestion)}
                      >
                        {suggestion}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {isSearching && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center space-y-4">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
                  <div>
                    <h3 className="text-lg">AI is analyzing your request...</h3>
                    <p className="text-muted-foreground">
                      Finding the best healthcare options for you
                    </p>
                  </div>
                </div>
              </div>
            )}

            {searchResults.length > 0 && !isSearching && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl">Search Results</h2>
                  <Badge variant="secondary">
                    {searchResults.length} results found
                  </Badge>
                </div>

                <div className="space-y-4">
                  {searchResults.map((result) => (
                    <Card
                      key={result.id}
                      className="hover:shadow-lg transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-3">
                              <Badge className={getTypeColor(result.type)}>
                                {getTypeIcon(result.type)}
                                <span className="ml-1 capitalize">
                                  {result.type}
                                </span>
                              </Badge>
                              <Badge
                                variant="outline"
                                className="bg-green-50 text-green-700 border-green-200"
                              >
                                <Sparkles className="w-3 h-3 mr-1" />
                                {result.aiMatch}% AI Match
                              </Badge>
                            </div>

                            <div>
                              <h3 className="text-lg font-semibold">
                                {result.name}
                              </h3>
                              {result.specialty && (
                                <p className="text-primary">
                                  {result.specialty}
                                </p>
                              )}
                            </div>

                            <p className="text-muted-foreground">
                              {result.description}
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div className="flex items-center gap-2">
                                <Star className="w-4 h-4 text-yellow-500" />
                                <span>{result.rating} rating</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                <span>{result.distance} away</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4 text-muted-foreground" />
                                <span>{result.phone}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-muted-foreground" />
                                <span className="text-green-600">
                                  {result.availability}
                                </span>
                              </div>
                            </div>

                            <p className="text-sm text-muted-foreground">
                              {result.address}
                            </p>
                          </div>

                          <div className="flex flex-col gap-2 ml-4">
                            <Button size="sm">
                              Book Now
                              <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Chatbot Widget */}
      <ChatWidget />
    </div>
  );
};

// --- Chatbot Widget Component ---
const ChatWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "<strong>Hi 👋, how can we help?</strong>" },
  ]);
  const [input, setInput] = useState("");
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages]);

  function getChatId() {
    if (typeof window === "undefined") return "";
    let chatId = sessionStorage.getItem("chatId");
    if (!chatId) {
      chatId = "chat_" + Math.random().toString(36).substr(2, 9);
      sessionStorage.setItem("chatId", chatId);
    }
    return chatId;
  }

  async function sendMessage() {
    if (!input.trim()) return;
    const messageText = input;
    setMessages((msgs) => [...msgs, { from: "user", text: messageText }]);
    const chatId = getChatId();
    setInput("");
    try {
      const res = await fetch(CHAT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId,
          message: messageText,
          route: CHAT_ROUTE,
        }),
      });
      const data = await res.json();
      setMessages((msgs) => [
        ...msgs,
        {
          from: "bot",
          text: data.output || "Sorry, I couldn't understand that.",
        },
      ]);
    } catch (err) {
      setMessages((msgs) => [
        ...msgs,
        { from: "bot", text: "Sorry, there was a problem connecting to chat." },
      ]);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: "#854fff",
            color: "#fff",
            border: "none",
            width: 50,
            height: 50,
            borderRadius: "50%",
            cursor: "pointer",
            fontSize: 20,
            zIndex: 1001,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
          }}
          aria-label="Open chat"
        >
          💬
        </button>
      )}

      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            width: 350,
            height: 500,
            background: "#fff",
            borderRadius: 12,
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            zIndex: 1000,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "#854fff",
              color: "#fff",
              padding: 20,
              fontWeight: "bold",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 18,
            }}
          >
            <span>Chat</span>
            <button
              onClick={() => setOpen(false)}
              style={{
                background: "none",
                border: "none",
                color: "#fff",
                fontSize: 20,
                cursor: "pointer",
              }}
              aria-label="Close chat"
            >
              ✖
            </button>
          </div>

          <div
            ref={bodyRef}
            style={{
              flex: 1,
              padding: 20,
              overflowY: "auto",
              background: "#fff",
            }}
          >
            {messages.map((msg, i) => (
              <p
                key={i}
                style={{
                  marginBottom: 15,
                  padding: 12,
                  borderRadius: 8,
                  fontSize: 14,
                  wordWrap: "break-word",
                  color: msg.from === "bot" ? "#fff" : "#333",
                  background: msg.from === "bot" ? "#854fff" : "#f1f1f1",
                  marginTop: msg.from === "bot" && i > 0 ? 10 : 0,
                }}
                dangerouslySetInnerHTML={{ __html: msg.text }}
              />
            ))}
          </div>

          <div
            style={{
              padding: 12,
              borderTop: "1px solid #ddd",
              display: "flex",
              gap: 10,
              background: "#fff",
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message here..."
              style={{
                flex: 1,
                padding: 8,
                border: "1px solid #ddd",
                borderRadius: 8,
                outline: "none",
                fontSize: 14,
              }}
              aria-label="Chat input"
            />
            <button
              onClick={sendMessage}
              style={{
                background: "#854fff",
                color: "#fff",
                border: "none",
                padding: "8px 16px",
                borderRadius: 8,
                cursor: "pointer",
                fontSize: 14,
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AISearchPage;
