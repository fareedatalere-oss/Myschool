
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Shield, Globe2, Mail, BadgeCheck, Settings, LogOut, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [userData, setUserData] = useState({
    username: "Learner",
    role: "Student",
    country: "United States",
    email: "user@example.com"
  });
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUserData({
        username: localStorage.getItem('userName') || "Learner",
        role: localStorage.getItem('userRole') || "Student",
        country: localStorage.getItem('userCountry') || "United States",
        email: localStorage.getItem('userEmail') || "user@example.com"
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-headline font-bold text-primary">Your Profile</h1>
        <Button variant="destructive" onClick={handleLogout} className="rounded-xl gap-2">
          <LogOut className="h-4 w-4" /> Logout
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="space-y-6">
          <Card className="border-2 border-primary/5 text-center p-8 bg-white">
            <div className="relative inline-block mb-4">
              <div className="h-32 w-32 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center">
                <User className="h-16 w-16 text-primary" />
              </div>
              <Button size="icon" className="absolute bottom-0 right-0 h-8 w-8 rounded-full shadow-lg">
                <Settings className="h-4 w-4" />
              </Button>
            </div>
            <h2 className="text-2xl font-headline font-bold text-primary">{userData.username}</h2>
            <p className="text-muted-foreground mb-4">@{userData.username.toLowerCase().replace(/\s/g, '')}</p>
            <div className="flex justify-center gap-2">
              <Badge className="bg-primary hover:bg-primary font-bold">{userData.role}</Badge>
              <Badge variant="outline" className="border-secondary text-secondary font-bold">Verified</Badge>
            </div>
          </Card>

          <Card className="border-2 border-primary/5 bg-white overflow-hidden">
            <CardHeader className="bg-primary/5 border-b">
              <CardTitle className="text-lg font-headline flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Security Status
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Transaction PIN</span>
                <span className="text-green-600 font-bold">Enabled</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">2FA</span>
                <span className="text-orange-600 font-bold">Disabled</span>
              </div>
              <Button variant="outline" className="w-full text-xs h-8 border-primary/20">Manage Security</Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card className="border-2 border-primary/5 bg-white">
            <CardHeader>
              <CardTitle className="font-headline">Personal Information</CardTitle>
              <CardDescription>Update your global account settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" /> Full Name
                  </Label>
                  <Input defaultValue={userData.username} className="h-11 bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-muted-foreground" /> Email Address
                  </Label>
                  <Input defaultValue={userData.email} disabled className="h-11 bg-background/50 opacity-60" />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-muted-foreground" /> Country
                  </Label>
                  <Input defaultValue={userData.country} className="h-11 bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <BadgeCheck className="h-4 w-4 text-muted-foreground" /> Current Role
                  </Label>
                  <Input defaultValue={userData.role} disabled className="h-11 bg-background/50 opacity-60" />
                </div>
              </div>
              <div className="pt-4 border-t flex justify-end">
                <Button className="bg-primary hover:bg-primary/90 font-bold rounded-xl px-8 h-12">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/5 bg-white">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary" />
                Transaction Settings
              </CardTitle>
              <CardDescription>Manage your unique 5-digit PIN for global library and store access.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-secondary/10 p-4 rounded-xl flex items-center justify-between">
                <p className="text-sm text-muted-foreground pr-8">Your transaction PIN is used for secure library resource downloads and store purchases.</p>
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-all">Change PIN</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
