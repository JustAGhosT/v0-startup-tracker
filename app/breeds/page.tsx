'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, ArrowUpDown } from "lucide-react";
import Image from "next/image";
import { poultryBreeds } from "@/lib/data/poultry-breeds";

export default function BreedsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['all', 'chicken', 'duck', 'goose', 'turkey', 'guinea-fowl', 'pigeon'];

  const filteredBreeds = poultryBreeds
    .filter(breed => {
      const matchesSearch = breed.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          breed.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || breed.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'weight':
          return parseFloat(a.weight.male) - parseFloat(b.weight.male);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Breed Standards</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Comprehensive information about recognized poultry breeds with detailed standards and characteristics.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search breeds..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category} className="capitalize">
                    {category === 'all' ? 'All Categories' : category.replace('-', ' ')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <ArrowUpDown className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="category">Category</SelectItem>
                <SelectItem value="weight">Weight</SelectItem>
              </SelectContent>
            </Select>

            <div className="text-sm text-gray-600 flex items-center">
              Showing {filteredBreeds.length} of {poultryBreeds.length} breeds
            </div>
          </div>
        </div>

        {/* Breeds Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBreeds.map((breed) => (
            <Card key={breed.id} className="group hover:shadow-lg transition-all duration-300 bg-white">
              <div className="aspect-square overflow-hidden rounded-t-lg">
                <Image
                  src={breed.imageUrl || '/placeholder-bird.jpg'}
                  alt={breed.name}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{breed.name}</CardTitle>
                  <Badge variant="secondary" className="capitalize">
                    {breed.category.replace('-', ' ')}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-sm line-clamp-3">
                  {breed.description}
                </CardDescription>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Male Weight:</span>
                    <span className="font-medium">{breed.weight.male}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Female Weight:</span>
                    <span className="font-medium">{breed.weight.female}</span>
                  </div>
                  {breed.eggProduction && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Egg Production:</span>
                      <span className="font-medium">{breed.eggProduction}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Temperament:</span>
                    <span className="font-medium">{breed.temperament}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Key Characteristics:</h4>
                  <div className="flex flex-wrap gap-1">
                    {breed.characteristics.slice(0, 3).map((char, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {char}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredBreeds.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No breeds found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}