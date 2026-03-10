
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, School, UserCircle, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Role = "Student" | "Teacher" | "Visitor";

export default function LoginPage() {
  const [role, setRole] = useState<Role | null>(null);
  const [visitorCode, setVisitorCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleVisitorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (visitorCode === "08162810155") {
      setLoading(true);
      if (typeof window !== 'undefined') {
        localStorage.setItem('userRole', 'Visitor');
        localStorage.setItem('userName', 'Guest Visitor');
      }
      router.push("/dashboard");
    } else {
      setError("Get approval from admin first you are not allow to sign in or sign up this app is down for sale okay");
    }
  };

  const handleRestrictedAccess = () => {
    setError("Get approval from admin first you are not allow to sign in or sign up this app is down for sale okay");
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="max-w-md w-full animate-slide-up space-y-6">
          <Alert variant="destructive" className="border-2 border-destructive bg-destructive/5 py-8 text-center flex flex-col items-center">
            <AlertCircle className="h-12 w-12 mb-4" />
            <AlertTitle className="text-2xl font-headline font-bold mb-2 text-destructive">Access Denied</AlertTitle>
            <AlertDescription className="text-lg leading-relaxed text-destructive">
              {error}
            </AlertDescription>
          </Alert>
          <Button variant="outline" className="w-full h-12 rounded-xl" onClick={() => { setError(null); setRole(null); }}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Login Options
          </Button>
        </div>
      </div>
    );
  }

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-background">
        <div className="max-w-md w-full animate-slide-up">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 mb-6 text-muted-foreground hover:text-primary transition-colors">
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <h1 className="text-4xl font-headline font-bold text-primary mb-2">Login</h1>
            <p className="text-muted-foreground">Please select your role</p>
          </div>

          <div className="grid gap-4">
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-destructive hover:bg-destructive/5 group"
              onClick={handleRestrictedAccess}
            >
              <GraduationCap className="h-8 w-8 text-primary group-hover:text-destructive transition-colors" />
              <span>Login as Student</span>
            </Button>
            <Button 
              variant="outline" 
              className="h-20 text-lg gap-4 rounded-xl border-2 hover:border-destructive hover:bg-destructive/5 group"
              onClick={handleRestrictedAccess}
            >
              <School className="h-8 w-8 text-primary group-hover:text-destructive transition-colors" />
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
          <CardTitle className="text-3xl font-headline text-primary">Visitor Access</CardTitle>
          <CardDescription>Enter the global verification code to proceed</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVisitorLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="visitorCode">Access Code</Label>
              <Input 
                id="visitorCode" 
                type="password" 
                placeholder="Enter verification code" 
                required 
                className="h-12 rounded-lg text-center text-xl tracking-widest"
                value={visitorCode}
                onChange={(e) => setVisitorCode(e.target.value)}
              />
            </div>
            <Button 
              type="submit" 
              className="w-full h-12 text-lg bg-primary hover:bg-primary/90 rounded-xl"
              disabled={loading}
            >
              {loading ? "Verifying..." : "Enter App"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
