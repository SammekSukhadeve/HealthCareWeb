"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import {
  Heart,
  Stethoscope,
  Calendar,
  Shield,
  Users,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "AI-Powered Search",
    description:
      "Find the best healthcare providers using our intelligent AI system that matches your needs.",
    features: [
      "Smart recommendations",
      "Real-time availability",
      "Verified providers",
    ],
    color: "text-red-500",
    bgColor: "bg-red-50 dark:bg-red-950/20",
  },
  {
    icon: Stethoscope,
    title: "Instant Booking",
    description:
      "Book appointments with doctors, specialists, and healthcare facilities in seconds.",
    features: [
      "Same-day appointments",
      "Online scheduling",
      "Reminder notifications",
    ],
    color: "text-blue-500",
    bgColor: "bg-blue-50 dark:bg-blue-950/20",
  },
  {
    icon: Shield,
    title: "Health Records",
    description:
      "Secure digital health records accessible anywhere, anytime with complete privacy.",
    features: ["HIPAA compliant", "Cloud storage", "Easy sharing"],
    color: "text-green-500",
    bgColor: "bg-green-50 dark:bg-green-950/20",
  },
  {
    icon: Users,
    title: "Telemedicine",
    description:
      "Connect with healthcare professionals from the comfort of your home.",
    features: ["Video consultations", "Prescription refills", "Follow-up care"],
    color: "text-purple-500",
    bgColor: "bg-purple-50 dark:bg-purple-950/20",
  },
  {
    icon: Calendar,
    title: "Appointment Management",
    description:
      "Organize and manage all your healthcare appointments in one place.",
    features: ["Calendar sync", "Multiple providers", "Rescheduling"],
    color: "text-orange-500",
    bgColor: "bg-orange-50 dark:bg-orange-950/20",
  },
  {
    icon: Clock,
    title: "Emergency Care",
    description:
      "Quick access to emergency services and urgent care facilities.",
    features: ["24/7 support", "Location tracking", "Direct contact"],
    color: "text-red-600",
    bgColor: "bg-red-50 dark:bg-red-950/20",
  },
];

export function ServicesSection() {
  const router = useRouter();
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Star className="mr-2 h-4 w-4" />
            Our Services
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Comprehensive Healthcare{" "}
            <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From AI-powered search to telemedicine consultations, we provide
            everything you need for a seamless healthcare experience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isAICard = service.title === "AI-Powered Search";
            const isBookingCard = service.title === "Instant Booking";
            const isHealthRecordsCard = service.title === "Health Records";
            const isTelemedicineCard = service.title === "Telemedicine";
            const isAppointmentManagementCard =
              service.title === "Appointment Management";
            const isEmergencyCareCard = service.title === "Emergency Care";
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-gray-800"
                onClick={
                  isAICard
                    ? () => router.push("/ai-search")
                    : isBookingCard
                    ? () => router.push("/booking")
                    : isHealthRecordsCard
                    ? () => router.push("/health-records")
                    : isTelemedicineCard
                    ? () => router.push("/telemedicine")
                    : isAppointmentManagementCard
                    ? () => router.push("/AppointmentManagementPage")
                    : isEmergencyCareCard
                    ? () => router.push("/EmergencyCarePage")
                    : undefined
                }
                style={
                  isAICard ||
                  isBookingCard ||
                  isHealthRecordsCard ||
                  isTelemedicineCard ||
                  isAppointmentManagementCard ||
                  isEmergencyCareCard
                    ? { cursor: "pointer" }
                    : {}
                }
              >
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl mb-2">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center text-sm text-muted-foreground"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-white transition-colors duration-300"
                    onClick={
                      isAICard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/ai-search");
                          }
                        : isBookingCard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/booking");
                          }
                        : isHealthRecordsCard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/health-records");
                          }
                        : isTelemedicineCard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/telemedicine");
                          }
                        : isAppointmentManagementCard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/AppointmentManagementPage");
                          }
                        : isEmergencyCareCard
                        ? (e) => {
                            e.stopPropagation();
                            router.push("/EmergencyCarePage");
                          }
                        : undefined
                    }
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-3xl p-8 lg:p-12 border border-primary/20">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Transform Your Healthcare Experience?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust MediCare for their healthcare
              needs. Get started today and experience the future of healthcare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-6 text-lg"
                onClick={() => router.push("/signin")}
              >
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-6 text-lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
