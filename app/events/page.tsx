'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, Trophy, BookOpen } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Event {
  id: string;
  title: string;
  type: 'show' | 'meeting' | 'workshop' | 'social';
  date: string;
  time: string;
  location: string;
  description: string;
  registrationDeadline?: string;
  maxParticipants?: number;
  currentParticipants?: number;
  cost?: string;
  contactPerson?: string;
  requirements?: string[];
}

const events: Event[] = [
  {
    id: '1',
    title: 'Annual Championship Show',
    type: 'show',
    date: '2025-03-15',
    time: '08:00 - 17:00',
    location: 'Johannesburg Agricultural Centre, Johannesburg',
    description: 'Our premier annual event featuring all breed categories with special awards and recognition. This is the highlight of our showing calendar.',
    registrationDeadline: '2025-03-01',
    maxParticipants: 200,
    currentParticipants: 87,
    cost: 'R150 per entry',
    contactPerson: 'Sarah Mitchell - shows@poultryclubsa.co.za',
    requirements: ['Valid membership', 'Health certificates', 'Entry forms completed']
  },
  {
    id: '2',
    title: 'Beginner Poultry Keeping Workshop',
    type: 'workshop',
    date: '2025-04-08',
    time: '09:00 - 15:00',
    location: 'Cape Town Community Centre, Cape Town',
    description: 'Perfect for newcomers to poultry keeping. Learn about housing, feeding, health care, and basic breeding principles.',
    registrationDeadline: '2025-04-01',
    maxParticipants: 30,
    currentParticipants: 18,
    cost: 'R200 (includes lunch and materials)',
    contactPerson: 'Dr. James Cooper - education@poultryclubsa.co.za',
    requirements: ['Pre-registration required', 'Bring notebook and pen']
  },
  {
    id: '3',
    title: 'Regional Show - KwaZulu-Natal',
    type: 'show',
    date: '2025-05-20',
    time: '08:30 - 16:00',
    location: 'Durban Exhibition Centre, Durban',
    description: 'Regional competition featuring local breeders. Categories include chickens, ducks, geese, and specialty breeds.',
    registrationDeadline: '2025-05-10',
    maxParticipants: 150,
    currentParticipants: 42,
    cost: 'R100 per entry',
    contactPerson: 'Mark Stevens - kzn@poultryclubsa.co.za',
    requirements: ['Regional membership', 'Bird registration', 'Transport arrangements']
  },
  {
    id: '4',
    title: 'Monthly Club Meeting',
    type: 'meeting',
    date: '2025-02-28',
    time: '19:00 - 21:00',
    location: 'Club Headquarters, Pretoria',
    description: 'Regular monthly meeting to discuss club business, upcoming events, and member presentations.',
    currentParticipants: 0,
    contactPerson: 'Club Secretary - secretary@poultryclubsa.co.za'
  },
  {
    id: '5',
    title: 'Breeding and Genetics Seminar',
    type: 'workshop',
    date: '2025-06-12',
    time: '10:00 - 16:00',
    location: 'University of Stellenbosch, Stellenbosch',
    description: 'Advanced seminar on poultry genetics, selective breeding, and maintaining breed standards. Suitable for experienced breeders.',
    registrationDeadline: '2025-06-01',
    maxParticipants: 25,
    currentParticipants: 8,
    cost: 'R350 (includes materials and lunch)',
    contactPerson: 'Prof. Lisa van der Merwe - genetics@poultryclubsa.co.za',
    requirements: ['Advanced level', '2+ years breeding experience', 'Basic genetics knowledge helpful']
  },
  {
    id: '6',
    title: 'Family Fun Day',
    type: 'social',
    date: '2025-07-15',
    time: '10:00 - 16:00',
    location: 'Hartebeespoort Dam Resort, North West',
    description: 'Annual family gathering with activities for all ages, BBQ, and informal bird showing. Great for networking and socializing.',
    maxParticipants: 100,
    currentParticipants: 23,
    cost: 'R80 adults, R40 children',
    contactPerson: 'Social Committee - social@poultryclubsa.co.za'
  }
];

const getEventIcon = (type: string) => {
  switch (type) {
    case 'show':
      return <Trophy className="w-5 h-5" />;
    case 'workshop':
      return <BookOpen className="w-5 h-5" />;
    case 'meeting':
      return <Users className="w-5 h-5" />;
    case 'social':
      return <Users className="w-5 h-5" />;
    default:
      return <Calendar className="w-5 h-5" />;
  }
};

const getEventColor = (type: string) => {
  switch (type) {
    case 'show':
      return 'bg-amber-100 text-amber-800';
    case 'workshop':
      return 'bg-blue-100 text-blue-800';
    case 'meeting':
      return 'bg-green-100 text-green-800';
    case 'social':
      return 'bg-purple-100 text-purple-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const now = new Date();
  const upcomingEvents = events.filter(event => new Date(event.date) >= now);
  const pastEvents = events.filter(event => new Date(event.date) < now);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-ZA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Events & Shows</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">
              Join us for shows, workshops, meetings, and social events throughout the year.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id} className="bg-white shadow-md hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${getEventColor(event.type)} flex items-center gap-1 capitalize`}>
                        {getEventIcon(event.type)}
                        {event.type}
                      </Badge>
                      {event.maxParticipants && (
                        <span className="text-sm text-gray-500">
                          {event.currentParticipants}/{event.maxParticipants} registered
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <CardDescription className="text-base">
                      {event.description}
                    </CardDescription>

                    <div className="space-y-3">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2 text-green-600" />
                        <span className="font-medium">{formatDate(event.date)}</span>
                      </div>

                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-2 text-green-600" />
                        <span>{event.time}</span>
                      </div>

                      <div className="flex items-start text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{event.location}</span>
                      </div>

                      {event.cost && (
                        <div className="flex items-center text-gray-600">
                          <span className="w-4 h-4 mr-2 text-green-600 font-bold">R</span>
                          <span>{event.cost}</span>
                        </div>
                      )}

                      {event.registrationDeadline && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded p-2">
                          <span className="text-sm text-yellow-800">
                            <strong>Registration closes:</strong> {formatDate(event.registrationDeadline)}
                          </span>
                        </div>
                      )}

                      {event.requirements && (
                        <div>
                          <h4 className="font-semibold text-sm mb-1">Requirements:</h4>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {event.requirements.map((req, index) => (
                              <li key={index} className="flex items-start">
                                <span className="text-green-600 mr-1">•</span>
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {event.contactPerson && (
                        <div className="text-sm text-gray-600">
                          <strong>Contact:</strong> {event.contactPerson}
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700">
                        Register
                      </Button>
                      <Button variant="outline" className="flex-1">
                        More Info
                      </Button>
                    </div>

                    {event.maxParticipants && event.currentParticipants && (
                      <div className="bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{
                            width: `${(event.currentParticipants / event.maxParticipants) * 100}%`
                          }}
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {upcomingEvents.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No upcoming events</h3>
                <p className="text-gray-500">Check back soon for new events and workshops.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="past">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {pastEvents.map((event) => (
                <Card key={event.id} className="bg-white shadow-md opacity-75">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`${getEventColor(event.type)} flex items-center gap-1 capitalize`}>
                        {getEventIcon(event.type)}
                        {event.type}
                      </Badge>
                      <Badge variant="secondary">Completed</Badge>
                    </div>
                    <CardTitle className="text-xl">{event.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <CardDescription className="text-base">
                      {event.description}
                    </CardDescription>

                    <div className="space-y-3">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2 text-green-600" />
                        <span className="font-medium">{formatDate(event.date)}</span>
                      </div>

                      <div className="flex items-start text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 mt-0.5 text-green-600 flex-shrink-0" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" className="flex-1" disabled>
                        View Results
                      </Button>
                      <Button variant="outline" className="flex-1" disabled>
                        Photos
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {pastEvents.length === 0 && (
              <div className="text-center py-12">
                <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No past events</h3>
                <p className="text-gray-500">Past events will appear here after they're completed.</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}