
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Store, Search, Filter, ShoppingCart, Tag, Star, Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function StorePage() {
  const products = [
    { name: "Myschool Pro Kit", price: "$49.99", rating: 4.8, type: "Digital Bundle" },
    { name: "Global Lab Gear", price: "$29.50", rating: 4.5, type: "Physical" },
    { name: "Coding Bootcamp Access", price: "$19.00", rating: 4.9, type: "Course" },
    { name: "STEM Foundation Set", price: "$120.00", rating: 4.7, type: "Hardware" },
    { name: "Eco-Friendly Notebooks", price: "$15.00", rating: 4.4, type: "Merchandise" },
    { name: "Online Tutoring Credits", price: "$35.00", rating: 5.0, type: "Services" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">Myschool Store</h1>
          <p className="text-muted-foreground">Premium tools to accelerate your global education.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search store..." className="pl-10 h-11 rounded-full shadow-sm" />
          </div>
          <Button variant="outline" className="h-11 px-4 gap-2 rounded-full">
            <Filter className="h-4 w-4" /> Filters
          </Button>
          <Button className="h-11 w-11 p-0 rounded-full relative bg-primary hover:bg-primary/90">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-5 w-5 bg-secondary text-primary text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">0</span>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, i) => (
          <Card key={i} className="group border-2 border-primary/5 hover:border-primary/20 hover:shadow-xl transition-all overflow-hidden bg-white">
            <div className="h-48 bg-primary/5 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Package className="h-16 w-16 text-primary opacity-20" />
            </div>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="secondary" className="bg-secondary/10 text-primary border-0">{product.type}</Badge>
                <div className="flex items-center text-orange-500 text-xs font-bold">
                  <Star className="h-3 w-3 fill-current mr-1" /> {product.rating}
                </div>
              </div>
              <CardTitle className="font-headline text-xl text-primary">{product.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">Empower your learning journey with top-tier materials curated by global experts.</p>
              <div className="mt-4 flex items-center gap-2 text-primary font-bold">
                <Tag className="h-4 w-4" /> {product.price}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90 font-bold rounded-xl h-11">Add to Cart</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
