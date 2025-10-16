"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "./ui/button";
import {
  Sparkles,
  Heart,
  Shield,
  Clock,
  Users,
  Star,
  ChevronRight,
} from "lucide-react";

interface HeroSectionProps {
  onUseAI?: () => void;
}

export function HeroSection({ onUseAI }: HeroSectionProps) {
  const router = useRouter();
  const handleUseAI = () => {
    if (onUseAI) {
      onUseAI();
    } else {
      router.push("/ai-search");
    }
  };

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradients and decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-green-50/50 dark:from-blue-950/20 dark:via-background dark:to-green-950/20"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-green-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
              <Sparkles className="mr-2 h-4 w-4" />
              AI-Powered Healthcare Platform
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight">
                Your Health,{" "}
                <span className="bg-gradient-to-r from-primary via-blue-600 to-green-600 bg-clip-text text-transparent">
                  Our Priority
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
                Revolutionizing healthcare access with AI-powered
                recommendations. Find trusted providers, book appointments
                instantly, and take control of your health journey.
              </p>
            </div>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 py-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm">10K+ Users</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-5 w-5 text-yellow-500" />
                <span className="text-sm">4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="h-5 w-5 text-green-500" />
                <span className="text-sm">100% Secure</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleUseAI}
                size="lg"
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white px-8 py-6 text-lg group shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Sparkles className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Use AI to Find Care
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-lg border-2 hover:bg-muted/50"
              >
                Watch Demo
              </Button>
            </div>
          </div>

          <div className="relative">
            {/* Main image container */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-blue-50/50 to-green-50/50 dark:from-primary/5 dark:via-blue-950/20 dark:to-green-950/20 shadow-2xl">
              <img
                src="\WhatsApp Image 2025-10-17 at 01.20.20_5508b17a.jpg"
                alt="Healthcare Image"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>

            {/* Floating cards with enhanced design */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl border border-green-100 dark:border-green-900/20 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-medium">24/7 Available</div>
                  <div className="text-xs text-muted-foreground">
                    Always here for you
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl border border-blue-100 dark:border-blue-900/20 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-blue-500" />
                <div>
                  <div className="text-sm font-medium">Instant Booking</div>
                  <div className="text-xs text-muted-foreground">
                    Same day appointments
                  </div>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center space-x-4">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                  <div className="w-8 h-8 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Trusted by 1000+</div>
                  <div className="text-xs text-muted-foreground">
                    Healthcare providers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
