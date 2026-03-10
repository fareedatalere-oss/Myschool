"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, Globe2, BookOpen, MessageSquare, Megaphone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function DashboardPage() {
  const [userName, setUserName] = useState("Learner");
  const [role, setRole] = useState("Student");
  
  const newsImg = PlaceHolderImages.find(img => img.id === 'global-connect');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUserName(localStorage.getItem('userName') || "Learner");
      setRole(localStorage.getItem('userRole') || "Student");
    }
  }, []);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-primary rounded-3xl p-8 md:p-12 text-white overflow-hidden relative shadow-xl">
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-headline font-bold">Welcome back, {userName}!</h2>
          <p className="text-primary-foreground/80 text-lg">
            Ready to explore global education today? Your role as a <span className="text-secondary font-bold">{role}</span> gives you full access to all world learning modules.
          </p>
          <div className="pt-4 flex gap-4">
            <Button className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8 rounded-xl h-12">
              Resume Learning
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 rounded-xl h-12">
              Daily Challenge
            </Button>
          </div>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 hidden md:block">
          <GraduationCap className="h-full w-full" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Access */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-secondary/20 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline">Continue Reading</CardTitle>
                  <CardDescription>Global Economics 101</CardDescription>
                </div>
              </CardHeader>
            </Card>
            <Card className="border-2 border-primary/5 hover:border-primary/20 transition-all cursor-pointer group">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-secondary/20 p-3 rounded-2xl group-hover:scale-110 transition-transform">
                  <Globe2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline">Global Forum</CardTitle>
                  <CardDescription>32 new discussions</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>

          <Card className="overflow-hidden border-2 border-primary/5">
            <div className="relative h-48 bg-muted">
              {newsImg?.imageUrl ? (
                <Image 
                  src={newsImg.imageUrl} 
                  alt="Global news" 
                  fill 
                  className="object-cover"
                  data-ai-hint="global connection"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Globe2 className="h-12 w-12 text-primary opacity-20" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <h3 className="text-white text-2xl font-headline font-bold">New Educational Trends in 2024</h3>
              </div>
            </div>
            <CardContent className="pt-6">
              <p className="text-muted-foreground mb-4">
                Educational standards are evolving globally. Discover how digital libraries are bridging the gap between continents.
              </p>
              <Button variant="link" className="p-0 text-primary font-bold h-auto group">
                Read full article <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Announcements & Comms */}
        <div className="space-y-6">
          <Card className="border-2 border-primary/5 bg-white shadow-sm h-full">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Megaphone className="h-5 w-5 text-secondary" />
                <CardTitle className="text-xl font-headline">Announcements</CardTitle>
              </div>
              <CardDescription>Important school updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { title: "Global Holiday Notice", time: "2h ago", text: "Myschool will be updating its library servers this weekend." },
                { title: "Teacher's Workshop", time: "1d ago", text: "Join the cross-country curriculum design meeting at 15:00 UTC." },
                { title: "New Course Alert", time: "2d ago", text: "Quantum Physics for Beginners is now available in the Edu section." },
              ].map((ann, i) => (
                <div key={i} className="border-b last:border-0 pb-4 last:pb-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-primary">{ann.title}</h4>
                    <span className="text-xs text-muted-foreground">{ann.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{ann.text}</p>
                </div>
              ))}
              <Button variant="outline" className="w-full mt-4 rounded-xl">View All Comms</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
