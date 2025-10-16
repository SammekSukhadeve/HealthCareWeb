"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ChevronLeft,
  Shield,
  Upload,
  Download,
  FileText,
  Calendar,
  User,
  Activity,
  Heart,
  Thermometer,
  Weight,
  Ruler,
  Eye,
  Plus,
  Search,
  Filter,
  Share2,
  Lock,
} from "lucide-react";

interface MedicalRecord {
  id: string;
  title: string;
  date: string;
  type: "lab" | "prescription" | "visit" | "imaging" | "vaccination";
  doctor: string;
  status: "completed" | "pending" | "scheduled";
  summary: string;
}

interface VitalSign {
  id: string;
  type: "blood_pressure" | "heart_rate" | "temperature" | "weight" | "height";
  value: string;
  unit: string;
  date: string;
  status: "normal" | "high" | "low";
}

const medicalRecords: MedicalRecord[] = [
  {
    id: "1",
    title: "Annual Physical Checkup",
    date: "2024-03-15",
    type: "visit",
    doctor: "Dr. Sarah Johnson",
    status: "completed",
    summary: "Routine physical examination with all vitals normal",
  },
  {
    id: "2",
    title: "Blood Work Panel",
    date: "2024-03-10",
    type: "lab",
    doctor: "Dr. Michael Smith",
    status: "completed",
    summary: "Complete blood count and metabolic panel",
  },
  {
    id: "3",
    title: "Chest X-Ray",
    date: "2024-02-28",
    type: "imaging",
    doctor: "Dr. Emily Wilson",
    status: "completed",
    summary: "Chest imaging for respiratory symptoms",
  },
  {
    id: "4",
    title: "Prescription Refill",
    date: "2024-02-20",
    type: "prescription",
    doctor: "Dr. Sarah Johnson",
    status: "pending",
    summary: "Medication refill for blood pressure",
  },
];

const vitalSigns: VitalSign[] = [
  {
    id: "1",
    type: "blood_pressure",
    value: "120/80",
    unit: "mmHg",
    date: "2024-03-15",
    status: "normal",
  },
  {
    id: "2",
    type: "heart_rate",
    value: "72",
    unit: "bpm",
    date: "2024-03-15",
    status: "normal",
  },
  {
    id: "3",
    type: "temperature",
    value: "98.6",
    unit: "°F",
    date: "2024-03-15",
    status: "normal",
  },
  {
    id: "4",
    type: "weight",
    value: "165",
    unit: "lbs",
    date: "2024-03-15",
    status: "normal",
  },
  {
    id: "5",
    type: "height",
    value: "5'8\"",
    unit: "",
    date: "2024-01-10",
    status: "normal",
  },
];

const HealthRecordsPage: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const getRecordIcon = (type: string) => {
    switch (type) {
      case "lab":
        return <Activity className="w-4 h-4" />;
      case "prescription":
        return <FileText className="w-4 h-4" />;
      case "visit":
        return <User className="w-4 h-4" />;
      case "imaging":
        return <Eye className="w-4 h-4" />;
      case "vaccination":
        return <Shield className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getRecordColor = (type: string) => {
    switch (type) {
      case "lab":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "prescription":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "visit":
        return "bg-green-100 text-green-700 border-green-200";
      case "imaging":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "vaccination":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getVitalIcon = (type: string) => {
    switch (type) {
      case "blood_pressure":
        return <Heart className="w-4 h-4" />;
      case "heart_rate":
        return <Activity className="w-4 h-4" />;
      case "temperature":
        return <Thermometer className="w-4 h-4" />;
      case "weight":
        return <Weight className="w-4 h-4" />;
      case "height":
        return <Ruler className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "scheduled":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-emerald-50 dark:from-background dark:via-background dark:to-green-950/20">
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
              <Shield className="w-6 h-6 text-green-600" />
              <h1 className="text-2xl">Health Records</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">24</p>
                  <p className="text-sm text-muted-foreground">Total Records</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">8</p>
                  <p className="text-sm text-muted-foreground">Recent Tests</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">100%</p>
                  <p className="text-sm text-muted-foreground">Secure</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="records" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="records">Medical Records</TabsTrigger>
            <TabsTrigger value="vitals">Vital Signs</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="records" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search medical records..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Medical Records List */}
            <div className="space-y-4">
              {medicalRecords.map((record) => (
                <Card
                  key={record.id}
                  className="hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                          {getRecordIcon(record.type)}
                        </div>
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-semibold">{record.title}</h3>
                            <Badge className={getRecordColor(record.type)}>
                              {getRecordIcon(record.type)}
                              <span className="ml-1 capitalize">
                                {record.type}
                              </span>
                            </Badge>
                            <Badge
                              variant="outline"
                              className={getStatusColor(record.status)}
                            >
                              {record.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {record.summary}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Dr: {record.doctor}</span>
                            <span>•</span>
                            <span>
                              {new Date(record.date).toLocaleDateString(
                                "en-GB"
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="vitals" className="space-y-6">
            {/* Latest Vitals */}
            <Card>
              <CardHeader>
                <CardTitle>Latest Vital Signs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vitalSigns.map((vital) => (
                    <div
                      key={vital.id}
                      className="flex items-center gap-3 p-4 border rounded-lg"
                    >
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        {getVitalIcon(vital.type)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground capitalize">
                          {vital.type.replace("_", " ")}
                        </p>
                        <p className="font-semibold">
                          {vital.value} {vital.unit}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {vital.date}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={
                          vital.status === "normal"
                            ? "text-green-600 border-green-200"
                            : vital.status === "high"
                            ? "text-red-600 border-red-200"
                            : "text-yellow-600 border-yellow-200"
                        }
                      >
                        {vital.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Add New Vital */}
            <Card>
              <CardHeader>
                <CardTitle>Record New Vital Sign</CardTitle>
              </CardHeader>
              <CardContent>
                <Button className="w-full md:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Vital Sign
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            {/* Upload Area */}
            <Card className="border-dashed border-2 border-muted">
              <CardContent className="p-12 text-center">
                <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg mb-2">Upload Medical Documents</h3>
                <p className="text-muted-foreground mb-4">
                  Drag and drop your medical documents here, or click to browse
                </p>
                <Button>
                  <Upload className="w-4 h-4 mr-2" />
                  Choose Files
                </Button>
                <p className="text-xs text-muted-foreground mt-2">
                  Supported formats: PDF, JPG, PNG (Max 10MB)
                </p>
              </CardContent>
            </Card>

            {/* Security Notice */}
            <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-green-600" />
                  <div>
                    <h4 className="font-medium text-green-800 dark:text-green-400">
                      Secure & HIPAA Compliant
                    </h4>
                    <p className="text-sm text-green-700 dark:text-green-300">
                      All your medical documents are encrypted and stored
                      securely in compliance with HIPAA regulations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
export default HealthRecordsPage;
