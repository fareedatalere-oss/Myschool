
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, School, UserCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

type Role = "Student" | "Teacher" | "Visitor";

export default function LoginPage() {
  const [role, setRole] = useState<Role | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login
    setTimeout(() => {
      // Set role in session-like storage
      if (typeof window !== 'undefined') {
        localStorage.setItem('userRole', role || 'Visitor');
        localStorage.setItem('userEmail', email);
      }
      router.push("/dashboard");
    }, 1000);
  };

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="max-w-md w-full animate-slide-up">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-4xl font-headline font-bold text-primary mb-2">Welcome Back</h1>
            <p className="text-muted-foreground">Please select your role to log in</p>
          </div>

          <div className="grid gap-4">
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => setRole("Student")}
            >
              <GraduationCap className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Login as Student</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => setRole("Teacher")}
            >
              <School className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Login as Teacher</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-primary hover:bg-primary/5 group"
              onClick={() => setRole("Visitor")}
            >
              <UserCircle className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
              <span>Login as Visitor</span>
            </Button>
          </div>
          
          <p className="mt-8 text-center text-muted-foreground">
            Don't have an account? <Link href="/auth/signup" className="text-primary font-bold hover:underline">Sign Up</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <Card className="max-w-md w-full border-2 border-primary/10 shadow-xl animate-fade-in">
        <CardHeader className="text-center space-y-1">
          <Button 
            variant="ghost" 
            size="sm" 
            className="absolute left-6 top-6"
            onClick={() => setRole(null)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Role
          </Button>
          <CardTitle className="text-3xl font-headline text-primary">Login as {role}</CardTitle>
          <CardDescription>Enter your credentials to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                required 
                className="h-12 rounded-lg"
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
                className="h-12 rounded-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-lg bg-primary hover:bg-primary/90 rounded-xl"
              disabled={loading}
            >
              {loading ? "Authenticating..." : "Login"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
