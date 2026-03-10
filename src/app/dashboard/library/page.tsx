"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LibraryBig, Search, Filter, BookOpen, Download, Bookmark, FileText } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export default function LibraryPage() {
  const libHero = PlaceHolderImages.find(img => img.id === 'library-books');

  const materials = [
    { title: "Standard Physics Vol. 1", type: "Textbook", author: "Dr. Elena Vance", pages: 450 },
    { title: "Post-Colonial Global Trade", type: "Research Paper", author: "Univ. of Oxford", pages: 120 },
    { title: "Calculus for Beginners", type: "Article", author: "Mark Thompson", pages: 15 },
    { title: "World History: 1900-2000", type: "Textbook", author: "Professor Aris", pages: 620 },
    { title: "Sustainable Energy Solutions", type: "Academic Paper", author: "MIT Press", pages: 85 },
    { title: "Linguistic Patterns in Asia", type: "Journal", author: "Sarah Li", pages: 310 },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Digital Library</h1>
          <p className="text-muted-foreground">Browse millions of global academic materials.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search books, authors..." className="pl-10 h-11 rounded-full shadow-sm" />
          </div>
          <Button variant="outline" className="h-11 px-4 gap-2 rounded-full">
            <Filter className="h-4 w-4" /> Filters
          </Button>
        </div>
      </div>

      {/* Featured Book */}
      <Card className="overflow-hidden border-2 border-primary/5 bg-gradient-to-r from-primary to-primary/80 text-white shadow-xl">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 relative h-64 md:h-auto bg-muted">
            {libHero?.imageUrl ? (
              <Image 
                src={libHero.imageUrl} 
                alt="Library Books" 
                fill 
                className="object-cover"
                data-ai-hint="modern library"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <LibraryBig className="h-20 w-20 text-white opacity-20" />
              </div>
            )}
          </div>
          <div className="md:w-2/3 p-8 space-y-4">
            <Badge className="bg-secondary text-primary hover:bg-secondary">Curated Pick</Badge>
            <h2 className="text-3xl md:text-5xl font-headline font-bold">The Great Global Encyclopedia</h2>
            <p className="text-primary-foreground/80 leading-relaxed text-lg max-w-xl">
              Access the most comprehensive educational database ever built. Updated daily with new research and journals from top universities globally.
            </p>
            <div className="flex gap-4 pt-4">
              <Button className="bg-white text-primary hover:bg-white/90 font-bold px-8 h-12 rounded-xl">Start Reading</Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-12 rounded-xl">Save to Collection</Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {["Science", "History", "Math", "Law", "Art", "Language"].map((cat) => (
          <Button key={cat} variant="outline" className="h-24 flex-col gap-2 border-2 border-primary/5 hover:border-primary/20 hover:bg-primary/5 rounded-2xl">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="font-bold">{cat}</span>
          </Button>
        ))}
      </div>

      {/* Resource List */}
      <div className="space-y-4">
        <h3 className="text-2xl font-headline font-bold text-primary">New Arrivals</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((item, i) => (
            <Card key={i} className="group border-2 border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all overflow-hidden bg-white">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-12 w-12 bg-secondary/20 rounded-xl flex items-center justify-center text-primary">
                  <FileText className="h-6 w-6" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <h4 className="font-bold text-primary truncate group-hover:text-secondary transition-colors">{item.title}</h4>
                  <p className="text-xs text-muted-foreground">{item.type} • {item.author}</p>
                </div>
              </CardHeader>
              <CardContent className="pb-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span>{item.pages} Pages</span>
                  <span>PDF, EPUB</span>
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1 bg-primary/5 text-primary hover:bg-primary hover:text-white border-0 rounded-lg h-9">
                    <BookOpen className="h-4 w-4 mr-2" /> Read
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary rounded-lg">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-primary rounded-lg">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
