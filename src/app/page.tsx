"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, Globe2, BookOpen, Users } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-education');

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <header className="px-6 py-4 flex items-center justify-between border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          < GraduationCap className="h-8 w-8 text-primary" />
          <span className="text-2xl font-headline font-bold tracking-tight text-primary">Myschool</span>
        </div>
        <div className="flex gap-4">
          <Link href="/auth/login">
            <Button variant="ghost" className="font-medium">Log In</Button>
          </Link>
          <Link href="/auth/signup">
            <Button className="bg-primary hover:bg-primary/90 font-medium px-6">Join Now</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-6 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <h1 className="text-5xl lg:text-7xl font-headline font-bold leading-tight text-primary">
              Connecting <span className="text-secondary">Education</span> Across the Globe
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
              Myschool is a powerful platform that connects entire schools in one place, 
              bringing the world's best educational resources to your fingertips.
            </p>
            <div className="flex gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-primary text-white h-14 px-8 text-lg rounded-xl">
                  Get Started for Free
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-xl border-primary text-primary">
                Explore Edu
              </Button>
            </div>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl animate-fade-in bg-muted">
            {heroImg?.imageUrl ? (
              <Image 
                src={heroImg.imageUrl} 
                alt="Students globally" 
                fill 
                className="object-cover"
                data-ai-hint="students learning"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <GraduationCap className="h-24 w-24 text-primary opacity-20" />
              </div>
            )}
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-headline font-bold text-primary mb-4">Why Myschool?</h2>
              <p className="text-muted-foreground text-lg">Powerful features built for students, teachers, and schools worldwide.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Globe2, title: "Global Reach", desc: "Connect with students and teachers from every country on Earth." },
                { icon: BookOpen, title: "Resource Hub", desc: "Access a massive library of textbooks, papers, and courses." },
                { icon: Users, title: "Role-Based Tools", desc: "Custom dashboards for Students, Teachers, and Visitors." },
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl border bg-background/50 hover:shadow-lg transition-all group">
                  <feature.icon className="h-12 w-12 text-secondary mb-6 group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-headline font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 border-t text-center text-muted-foreground">
        <p>© {new Date().getFullYear()} Myschool. Built for the future of education.</p>
      </footer>
    </div>
  );
}
