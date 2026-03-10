
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, School, UserCircle, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { COUNTRIES } from "@/lib/countries";
import { TimerOverlay } from "@/components/auth/timer-overlay";

type Step = "ROLE" | "CREDS" | "TIMER_CREDS" | "PROFILE" | "TIMER_PROFILE";
type Role = "Student" | "Teacher" | "Visitor";

export default function SignupPage() {
  const [step, setStep] = useState<Step>("ROLE");
  const [role, setRole] = useState<Role | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  
  const router = useRouter();

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("TIMER_CREDS");
  };

  const handleProfileComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("TIMER_PROFILE");
  };

  const onCredsTimerComplete = () => {
    setStep("PROFILE");
  };

  const onProfileTimerComplete = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('userRole', role || 'Visitor');
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userCountry', country);
      localStorage.setItem('userName', username);
    }
    router.push("/dashboard");
  };

  if (step === "ROLE") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="max-w-md w-full animate-slide-up">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-4xl font-headline font-bold text-primary mb-2">Create Account</h1>
            <p className="text-muted-foreground">Select your role to start your global journey</p>
          </div>

          <div className="grid gap-4">
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => { setRole("Student"); setStep("CREDS"); }}
            >
              <GraduationCap className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Student</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => { setRole("Teacher"); setStep("CREDS"); }}
            >
              <School className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Teacher</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => { setRole("Visitor"); setStep("CREDS"); }}
            >
              <UserCircle className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Visitor</span>
            </Button>
          </div>
          
          <p className="mt-8 text-center text-muted-foreground">
            Already have an account? <Link href="/auth/login" className="text-primary font-bold hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    );
  }

  if (step === "CREDS") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <Card className="max-w-md w-full border-2 border-primary/10 shadow-xl animate-fade-in">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline text-primary">Basic Info</CardTitle>
            <CardDescription>Step 1 of 2: Let's secure your account as {role}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreateAccount} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@example.com" 
                  required 
                  className="h-12"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="h-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg bg-primary hover:bg-primary/90 rounded-xl">
                Create Account
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === "TIMER_CREDS") {
    return (
      <TimerOverlay 
        duration={15} 
        message="Verifying your identity..." 
        onComplete={onCredsTimerComplete} 
      />
    );
  }

  if (step === "PROFILE") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <Card className="max-w-md w-full border-2 border-primary/10 shadow-xl animate-fade-in">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
            </div>
            <CardTitle className="text-3xl font-headline text-primary">Account Created!</CardTitle>
            <CardDescription>Step 2 of 2: Tell us more about you</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleProfileComplete} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="country">Select Country</Label>
                <Select value={country} onValueChange={setCountry} required>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Choose your country" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input 
                  id="username" 
                  placeholder="CoolLearner2024" 
                  required 
                  className="h-12"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pin">5-Digit Transaction PIN</Label>
                <Input 
                  id="pin" 
                  type="password" 
                  maxLength={5} 
                  pattern="\d{5}"
                  placeholder="•••••" 
                  required 
                  className="h-12 tracking-widest text-lg"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg bg-primary hover:bg-primary/90 rounded-xl">
                Done
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === "TIMER_PROFILE") {
    return (
      <TimerOverlay 
        duration={15} 
        message="Finalizing your global profile..." 
        onComplete={onProfileTimerComplete} 
      />
    );
  }

  return null;
}
