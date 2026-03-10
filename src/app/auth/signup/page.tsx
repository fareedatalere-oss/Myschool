
"use client";

import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="max-w-md w-full animate-slide-up space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 text-muted-foreground hover:text-primary transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl font-headline font-bold text-primary mb-2">Join Myschool</h1>
        </div>

        <Alert variant="destructive" className="border-2 border-destructive bg-destructive/5 py-10 text-center flex flex-col items-center shadow-lg">
          <AlertCircle className="h-16 w-16 mb-4" />
          <AlertTitle className="text-3xl font-headline font-bold mb-4 text-destructive">Account Creation Suspended</AlertTitle>
          <AlertDescription className="text-xl leading-relaxed text-destructive font-medium">
            Get approval from admin first you are not allow to sign in or sign up this app is down for sale okay
          </AlertDescription>
        </Alert>

        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            If you already have a Visitor access code, please use the login page.
          </p>
          <Link href="/auth/login">
            <Button variant="outline" className="w-full h-12 rounded-xl text-primary border-primary">
              Go to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
