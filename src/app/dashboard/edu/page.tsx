
"use client";

import { useState, useEffect } from "react";
import { recommendLearningPath, type LearningPathRecommendationOutput } from "@/ai/flows/ai-learning-path-recommendation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { GraduationCap, Sparkles, Globe2, Search, ArrowRight, Loader2, BookOpenCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function EduPage() {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<LearningPathRecommendationOutput | null>(null);
  const [role, setRole] = useState("Student");
  const [country, setCountry] = useState("Global");
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setRole(localStorage.getItem('userRole') || "Student");
      setCountry(localStorage.getItem('userCountry') || "United States");
      setUserName(localStorage.getItem('userName') || "Learner");
    }
  }, []);

  const getAiRecommendation = async () => {
    setLoading(true);
    try {
      const result = await recommendLearningPath({
        userRole: role,
        userCountry: country,
        userSubjects: ["Mathematics", "History", "Global Governance"],
        engagementHistory: "User has recently completed 'Intro to Global Trade' and frequently browses the history section."
      });
      setRecommendation(result);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Global Edu Hub</h1>
          <p className="text-muted-foreground">Discover resources from around the world tailored to your path.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search global courses..." className="pl-10 h-11 rounded-full bg-white shadow-sm" />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* AI Recommender Section */}
          <Card className="border-2 border-secondary/30 bg-gradient-to-br from-white to-secondary/5 overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl font-headline flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-secondary" />
                  AI Path Generator
                </CardTitle>
                <CardDescription>Personalized learning strategy powered by Myschool AI</CardDescription>
              </div>
              <Button 
                onClick={getAiRecommendation} 
                disabled={loading}
                className="bg-secondary text-primary hover:bg-secondary/80 font-bold rounded-xl"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Generate Now"}
              </Button>
            </CardHeader>
            <CardContent>
              {recommendation ? (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-white/50 p-6 rounded-2xl border border-secondary/20 leading-relaxed text-muted-foreground">
                    {recommendation.learningPathDescription}
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {recommendation.recommendedResources.map((res, i) => (
                      <Card key={i} className="bg-white border shadow-sm hover:shadow-md transition-all">
                        <CardHeader className="p-4 pb-2">
                          <h4 className="font-bold text-primary line-clamp-1">{res.title}</h4>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <p className="text-sm text-muted-foreground line-clamp-2">{res.description}</p>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                          <Button variant="link" className="p-0 text-secondary h-auto font-bold">Learn More</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-3xl">
                  <BookOpenCheck className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Click "Generate Now" to receive your personalized global learning path.</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Regular Resource List */}
          <div>
            <h3 className="text-2xl font-headline font-bold text-primary mb-6">Popular Resources in {country}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Advanced Calculus", level: "Intermediate", type: "Full Course", color: "bg-blue-100 text-blue-700" },
                { title: "History of World Art", level: "Beginner", type: "Resource Pack", color: "bg-purple-100 text-purple-700" },
                { title: "Ethics in AI", level: "Advanced", type: "Lecture Series", color: "bg-green-100 text-green-700" },
                { title: "Global Geography", level: "All Levels", type: "Interactive Map", color: "bg-orange-100 text-orange-700" },
              ].map((course, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border-2 border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all group cursor-pointer">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="secondary" className={course.color}>{course.type}</Badge>
                    <span className="text-xs text-muted-foreground">{course.level}</span>
                  </div>
                  <h4 className="text-xl font-headline font-bold text-primary mb-2 group-hover:text-secondary transition-colors">{course.title}</h4>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Globe2 className="h-4 w-4 mr-1" /> Available Worldwide
                  </div>
                  <div className="mt-6 flex justify-end">
                    <div className="h-10 w-10 bg-primary/5 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Categories */}
        <div className="space-y-6">
          <Card className="border-2 border-primary/5 sticky top-24">
            <CardHeader>
              <CardTitle className="font-headline">Subjects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Science & Tech", "Humanities", "Arts", "Business", "Languages", "Skill Dev", "Global Politics"].map((sub) => (
                <Button key={sub} variant="ghost" className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/5 h-11">
                  {sub}
                </Button>
              ))}
            </CardContent>
            <div className="p-6 border-t bg-primary/5 rounded-b-lg text-center">
              <p className="text-sm font-bold text-primary mb-2">Want to teach?</p>
              <Button size="sm" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white transition-all">Apply as Educator</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
