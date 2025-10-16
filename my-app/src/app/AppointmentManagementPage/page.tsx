"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  User,
  Plus,
  Search,
  Filter,
  Bell,
  Check,
  X,
  RefreshCw,
  ChevronRight,
  AlertCircle,
  Phone,
  Mail,
} from "lucide-react";

interface AppointmentData {
  id: string;
  title: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  location: string;
  type: "checkup" | "follow-up" | "consultation" | "procedure" | "emergency";
  status: "confirmed" | "pending" | "cancelled" | "completed";
  duration: string;
  notes?: string;
  reminderSet: boolean;
}

const upcomingAppointments: AppointmentData[] = [
  {
    id: "1",
    title: "Annual Physical Checkup",
    doctor: "Dr. Sarah Johnson",
    specialty: "General Medicine",
    date: "2024-03-25",
    time: "10:00 AM",
    location: "MediCare General Hospital",
    type: "checkup",
    status: "confirmed",
    duration: "45 minutes",
    reminderSet: true,
  },
  {
    id: "2",
    title: "Cardiology Follow-up",
    doctor: "Dr. Michael Smith",
    specialty: "Cardiology",
    date: "2024-03-28",
    time: "2:30 PM",
    location: "Heart Care Clinic",
    type: "follow-up",
    status: "confirmed",
    duration: "30 minutes",
    reminderSet: false,
  },
  {
    id: "3",
    title: "Dermatology Consultation",
    doctor: "Dr. Emily Wilson",
    specialty: "Dermatology",
    date: "2024-04-02",
    time: "11:15 AM",
    location: "Skin Health Center",
    type: "consultation",
    status: "pending",
    duration: "20 minutes",
    reminderSet: true,
  },
];

const recentAppointments: AppointmentData[] = [
  {
    id: "4",
    title: "Dental Cleaning",
    doctor: "Dr. Robert Brown",
    specialty: "Dentistry",
    date: "2024-03-15",
    time: "9:00 AM",
    location: "Smile Dental Clinic",
    type: "checkup",
    status: "completed",
    duration: "60 minutes",
    reminderSet: false,
  },
  {
    id: "5",
    title: "Eye Examination",
    doctor: "Dr. Lisa Davis",
    specialty: "Ophthalmology",
    date: "2024-03-10",
    time: "3:00 PM",
    location: "Vision Care Center",
    type: "checkup",
    status: "completed",
    duration: "30 minutes",
    reminderSet: false,
  },
];

const AppointmentManagementPage: React.FC = () => {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedAppointment, setSelectedAppointment] =
    useState<AppointmentData | null>(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "checkup":
        return <User className="w-4 h-4" />;
      case "follow-up":
        return <RefreshCw className="w-4 h-4" />;
      case "consultation":
        return <CalendarIcon className="w-4 h-4" />;
      case "procedure":
        return <AlertCircle className="w-4 h-4" />;
      case "emergency":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <CalendarIcon className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "checkup":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "follow-up":
        return "bg-green-100 text-green-700 border-green-200";
      case "consultation":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "procedure":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "emergency":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      case "completed":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleReschedule = (appointmentId: string) => {
    // Handle reschedule logic
    console.log("Reschedule appointment:", appointmentId);
  };

  const handleCancel = (appointmentId: string) => {
    // Handle cancel logic
    console.log("Cancel appointment:", appointmentId);
  };

  const handleSetReminder = (appointmentId: string) => {
    // Handle set reminder logic
    console.log("Set reminder for appointment:", appointmentId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-background to-amber-50 dark:from-background dark:via-background dark:to-orange-950/20">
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
              <CalendarIcon className="w-6 h-6 text-orange-600" />
              <h1 className="text-2xl">Appointment Management</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-sm text-muted-foreground">Upcoming</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white dark:from-green-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">12</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">2</p>
                  <p className="text-sm text-muted-foreground">Reminders Set</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">8</p>
                  <p className="text-sm text-muted-foreground">Providers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar and Quick Actions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white dark:from-orange-950/20 dark:to-background">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="w-5 h-5 text-orange-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule New Appointment
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Search className="w-4 h-4 mr-2" />
                  Find Available Slots
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Manage Reminders
                </Button>
              </CardContent>
            </Card>

            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>
          </div>

          {/* Appointments List */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs defaultValue="upcoming" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="all">All Appointments</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming" className="space-y-4">
                {/* Search and Filter */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search appointments..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      <Select
                        value={selectedFilter}
                        onValueChange={setSelectedFilter}
                      >
                        <SelectTrigger className="w-40">
                          <SelectValue placeholder="Filter" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="checkup">Checkups</SelectItem>
                          <SelectItem value="follow-up">Follow-ups</SelectItem>
                          <SelectItem value="consultation">
                            Consultations
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Upcoming Appointments */}
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <Card
                      key={appointment.id}
                      className="hover:shadow-lg transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                              {getTypeIcon(appointment.type)}
                            </div>
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-3">
                                <h3 className="font-semibold">
                                  {appointment.title}
                                </h3>
                                <Badge
                                  className={getTypeColor(appointment.type)}
                                >
                                  {appointment.type}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={getStatusColor(appointment.status)}
                                >
                                  {appointment.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Dr: {appointment.doctor} •{" "}
                                {appointment.specialty}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <CalendarIcon className="w-4 h-4" />
                                  <span>
                                    {new Date(
                                      appointment.date
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{appointment.time}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  <span>{appointment.location}</span>
                                </div>
                              </div>
                              {appointment.reminderSet && (
                                <div className="flex items-center gap-1 text-xs text-green-600">
                                  <Bell className="w-3 h-3" />
                                  <span>Reminder set</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleReschedule(appointment.id)}
                            >
                              Reschedule
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleCancel(appointment.id)}
                            >
                              Cancel
                            </Button>
                            {!appointment.reminderSet && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  handleSetReminder(appointment.id)
                                }
                              >
                                <Bell className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="recent" className="space-y-4">
                {/* Recent Appointments */}
                <div className="space-y-4">
                  {recentAppointments.map((appointment) => (
                    <Card
                      key={appointment.id}
                      className="hover:shadow-lg transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-4 flex-1">
                            <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                              {getTypeIcon(appointment.type)}
                            </div>
                            <div className="space-y-2 flex-1">
                              <div className="flex items-center gap-3">
                                <h3 className="font-semibold">
                                  {appointment.title}
                                </h3>
                                <Badge
                                  className={getTypeColor(appointment.type)}
                                >
                                  {appointment.type}
                                </Badge>
                                <Badge
                                  variant="outline"
                                  className={getStatusColor(appointment.status)}
                                >
                                  {appointment.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                Dr: {appointment.doctor} •{" "}
                                {appointment.specialty}
                              </p>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <CalendarIcon className="w-4 h-4" />
                                  <span>
                                    {new Date(
                                      appointment.date
                                    ).toLocaleDateString()}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  <span>{appointment.time}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">
                              View Summary
                            </Button>
                            <Button variant="outline" size="sm">
                              Book Follow-up
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="all" className="space-y-4">
                {/* All Appointments - Combined view */}
                <div className="space-y-4">
                  {[...upcomingAppointments, ...recentAppointments].map(
                    (appointment) => (
                      <Card
                        key={appointment.id}
                        className="hover:shadow-lg transition-shadow"
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4 flex-1">
                              <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                                {getTypeIcon(appointment.type)}
                              </div>
                              <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-3">
                                  <h3 className="font-semibold">
                                    {appointment.title}
                                  </h3>
                                  <Badge
                                    className={getTypeColor(appointment.type)}
                                  >
                                    {appointment.type}
                                  </Badge>
                                  <Badge
                                    variant="outline"
                                    className={getStatusColor(
                                      appointment.status
                                    )}
                                  >
                                    {appointment.status}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  Dr: {appointment.doctor} •{" "}
                                  {appointment.specialty}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <CalendarIcon className="w-4 h-4" />
                                    <span>
                                      {new Date(
                                        appointment.date
                                      ).toLocaleDateString()}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4" />
                                    <span>{appointment.time}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Button variant="ghost" size="sm">
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AppointmentManagementPage;
