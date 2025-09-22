'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Users,
  Trophy,
  BookOpen,
  Calendar,
  Star,
  Check,
  Mail,
  Phone,
  MapPin,
  CreditCard
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface MembershipTier {
  id: string;
  name: string;
  description: string;
  price: number;
  period: string;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
  color: string;
}

const membershipTiers: MembershipTier[] = [
  {
    id: 'individual',
    name: 'Individual',
    description: 'Perfect for single enthusiasts',
    price: 250,
    period: 'per year',
    features: [
      'Show entry privileges',
      'Monthly newsletter',
      'Resource library access',
      'Community forum access',
      'Judging guidelines',
      'Breed standard documentation'
    ],
    icon: <Users className="w-6 h-6" />,
    color: 'border-gray-200'
  },
  {
    id: 'family',
    name: 'Family',
    description: 'Great for family participation',
    price: 400,
    period: 'per year',
    features: [
      'Up to 4 family members',
      'All individual benefits',
      'Family show categories',
      'Educational workshops',
      'Youth mentorship program',
      'Family event discounts',
      'Priority show registration'
    ],
    popular: true,
    icon: <Users className="w-6 h-6" />,
    color: 'border-green-300 bg-green-50'
  },
  {
    id: 'junior',
    name: 'Junior',
    description: 'For members under 18',
    price: 100,
    period: 'per year',
    features: [
      'Special junior categories',
      'Educational programs',
      'Mentorship opportunities',
      'Youth competitions',
      'School visit programs',
      'Career guidance'
    ],
    icon: <Star className="w-6 h-6" />,
    color: 'border-blue-200'
  },
  {
    id: 'life',
    name: 'Life Member',
    description: 'One-time investment',
    price: 2500,
    period: 'lifetime',
    features: [
      'All family benefits',
      'Lifetime access',
      'Special recognition',
      'Advisory privileges',
      'VIP event access',
      'Legacy membership transfer',
      'Historical archive access'
    ],
    icon: <Trophy className="w-6 h-6" />,
    color: 'border-amber-200'
  }
];

const benefits = [
  {
    icon: <Trophy className="w-8 h-8 text-green-600" />,
    title: 'Show Participation',
    description: 'Enter your birds in sanctioned shows and competitions across South Africa'
  },
  {
    icon: <BookOpen className="w-8 h-8 text-green-600" />,
    title: 'Educational Resources',
    description: 'Access to comprehensive breed standards, care guides, and training materials'
  },
  {
    icon: <Users className="w-8 h-8 text-green-600" />,
    title: 'Community Network',
    description: 'Connect with fellow enthusiasts, mentors, and experienced breeders'
  },
  {
    icon: <Calendar className="w-8 h-8 text-green-600" />,
    title: 'Exclusive Events',
    description: 'Member-only workshops, seminars, and social gatherings'
  }
];

export default function MembershipPage() {
  const [activeTab, setActiveTab] = useState('plans');
  const [selectedTier, setSelectedTier] = useState<string>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
    experience: '',
    interests: [] as string[],
    newsletter: true,
    terms: false
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCheckboxChange = (field: string, checked: boolean) => {
    setFormData(prev => ({ ...prev, [field]: checked }));
  };

  const handleInterestChange = (interest: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      interests: checked
        ? [...prev.interests, interest]
        : prev.interests.filter(i => i !== interest)
    }));
  };

  const selectedTierData = membershipTiers.find(tier => tier.id === selectedTier);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Join Our Community</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Become part of South Africa's premier poultry breeding community and access exclusive resources, events, and opportunities.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="benefits">Membership Benefits</TabsTrigger>
            <TabsTrigger value="plans">Membership Plans</TabsTrigger>
            <TabsTrigger value="apply">Apply Now</TabsTrigger>
          </TabsList>

          {/* Benefits Tab */}
          <TabsContent value="benefits">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Join PCSA?</h2>
                <p className="text-lg text-gray-600">
                  Discover the many advantages of being part of our vibrant poultry community
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {benefits.map((benefit, index) => (
                  <Card key={index} className="text-center">
                    <CardHeader>
                      <div className="mx-auto mb-4">
                        {benefit.icon}
                      </div>
                      <CardTitle>{benefit.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {benefit.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-white rounded-lg p-8 shadow-md">
                <h3 className="text-2xl font-bold mb-6">Additional Member Benefits</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Check className="w-5 h-5 text-green-600 mr-2" />
                      Educational Support
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Monthly educational newsletter</li>
                      <li>• Access to breeding consultants</li>
                      <li>• Veterinary guidance network</li>
                      <li>• Online learning resources</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Check className="w-5 h-5 text-green-600 mr-2" />
                      Show Advantages
                    </h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Reduced entry fees</li>
                      <li>• Priority registration</li>
                      <li>• Judge training opportunities</li>
                      <li>• Show organization involvement</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Membership</h2>
                <p className="text-lg text-gray-600">
                  Select the membership tier that best fits your needs and interests
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {membershipTiers.map((tier) => (
                  <Card key={tier.id} className={`relative ${tier.color} ${tier.popular ? 'border-2' : ''}`}>
                    {tier.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-green-600 text-white px-4 py-1">
                          Most Popular
                        </Badge>
                      </div>
                    )}

                    <CardHeader className="text-center pb-2">
                      <div className="mx-auto mb-2 text-green-600">
                        {tier.icon}
                      </div>
                      <CardTitle className="text-xl">{tier.name}</CardTitle>
                      <CardDescription>{tier.description}</CardDescription>
                      <div className="mt-4">
                        <div className="text-3xl font-bold text-green-600">
                          R{tier.price.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">{tier.period}</div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <ul className="space-y-2">
                        {tier.features.map((feature, index) => (
                          <li key={index} className="flex items-start text-sm">
                            <Check className="w-4 h-4 text-green-600 mt-0.5 mr-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        className={`w-full ${tier.popular ? 'bg-green-600 hover:bg-green-700' : ''}`}
                        variant={tier.popular ? 'default' : 'outline'}
                        onClick={() => {
                          setSelectedTier(tier.id);
                          setActiveTab('apply');
                        }}
                      >
                        Choose {tier.name}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-12 text-center">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-2xl mx-auto">
                  <h3 className="font-semibold mb-2">Corporate & Group Memberships</h3>
                  <p className="text-gray-600 mb-4">
                    Special rates available for agricultural colleges, schools, and corporate groups.
                  </p>
                  <Button variant="outline">
                    Contact Us for Details
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Apply Tab */}
          <TabsContent value="apply">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Membership Application</h2>
                {selectedTierData && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                    <p className="text-green-800">
                      <strong>Selected:</strong> {selectedTierData.name} Membership - R{selectedTierData.price.toLocaleString()} {selectedTierData.period}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab('plans')}
                      className="mt-2"
                    >
                      Change Plan
                    </Button>
                  </div>
                )}
                <p className="text-gray-600">
                  Fill out the form below to start your membership application
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="w-5 h-5 mr-2" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Street Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                    />
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="province">Province</Label>
                      <Select value={formData.province} onValueChange={(value) => handleInputChange('province', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select province" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gauteng">Gauteng</SelectItem>
                          <SelectItem value="western-cape">Western Cape</SelectItem>
                          <SelectItem value="kwazulu-natal">KwaZulu-Natal</SelectItem>
                          <SelectItem value="eastern-cape">Eastern Cape</SelectItem>
                          <SelectItem value="free-state">Free State</SelectItem>
                          <SelectItem value="limpopo">Limpopo</SelectItem>
                          <SelectItem value="mpumalanga">Mpumalanga</SelectItem>
                          <SelectItem value="north-west">North West</SelectItem>
                          <SelectItem value="northern-cape">Northern Cape</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code</Label>
                      <Input
                        id="postalCode"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="experience">Poultry Experience</Label>
                    <Select value={formData.experience} onValueChange={(value) => handleInputChange('experience', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your experience level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (Less than 1 year)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (1-5 years)</SelectItem>
                        <SelectItem value="advanced">Advanced (5+ years)</SelectItem>
                        <SelectItem value="expert">Expert/Professional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-base font-medium">Areas of Interest</Label>
                    <div className="grid md:grid-cols-2 gap-2 mt-2">
                      {['Chickens', 'Ducks', 'Geese', 'Turkeys', 'Guinea Fowl', 'Pigeons', 'Showing', 'Breeding', 'Education', 'Conservation'].map((interest) => (
                        <div key={interest} className="flex items-center space-x-2">
                          <Checkbox
                            id={interest}
                            checked={formData.interests.includes(interest)}
                            onCheckedChange={(checked) => handleInterestChange(interest, checked as boolean)}
                          />
                          <Label htmlFor={interest} className="text-sm">{interest}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="newsletter"
                        checked={formData.newsletter}
                        onCheckedChange={(checked) => handleCheckboxChange('newsletter', checked as boolean)}
                      />
                      <Label htmlFor="newsletter" className="text-sm">
                        I would like to receive the monthly newsletter and event updates
                      </Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="terms"
                        checked={formData.terms}
                        onCheckedChange={(checked) => handleCheckboxChange('terms', checked as boolean)}
                        required
                      />
                      <Label htmlFor="terms" className="text-sm">
                        I agree to the Terms and Conditions and Privacy Policy *
                      </Label>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button variant="outline" className="flex-1">
                      Save as Draft
                    </Button>
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      disabled={!formData.terms}
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Continue to Payment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}