import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Droplets, Calendar, Sprout, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

// Default crops
const defaultCrops = [
  {
    id: 1,
    name: "Rice",
    image: "/rice crop.avif",
    yield: "4-6 tons/acre",
    waterNeed: "High",
    profitability: "54%",
    season: "Kharif"
  },
  {
    id: 2,
    name: "Wheat",
    image: "/wheat crop.jpg", 
    yield: "3-4 tons/acre",
    waterNeed: "Medium",
    profitability: "34%",
    season: "Rabi"
  },
  {
    id: 3,
    name: "Tomato",
    image: "/tomato crop.webp",
    yield: "15-20 tons/acre", 
    waterNeed: "Medium",
    profitability: "65%",
    season: "Year-round"
  }
];

// Location-based mock crops
const locationCrops = [
  {
    id: 4,
    name: "Rice",
    image: "/rice crop.avif",
    yield: "2-3 tons/acre",
    waterNeed: "Medium",
    profitability: "59%",
    season: "Kharif"
  },
  {
    id: 5,
    name: "Pineapple",
    image: "/pineapple crop.jpg",
    yield: "30-40 tons/acre",
    waterNeed: "High",
    profitability: "38%",
    season: "Annual"
  },
  {
    id: 6,
    name: "Brinjal",
    image: "/Brinjal crop.webp",
    yield: "1-1.5 tons/acre",
    waterNeed: "Low",
    profitability: "87% ",
    season: "Kharif"
  }
];

const cropCalendars = {
  Rice: [
    { week: 1, activity: "Sow rice seeds in nursery", month: "June", status: "completed" },
    { week: 3, activity: "Transplant seedlings to field", month: "July", status: "current" },
    { week: 6, activity: "Apply nitrogen fertilizer (Urea)", month: "August", status: "upcoming" },
    { week: 9, activity: "Irrigation and weeding", month: "September", status: "upcoming" },
    { week: 14, activity: "Harvest paddy", month: "October", status: "upcoming" }
  ],
  Wheat: [
    { week: 1, activity: "Sow wheat seeds", month: "November", status: "completed" },
    { week: 3, activity: "First irrigation", month: "December", status: "current" },
    { week: 6, activity: "Fertilizer application (DAP)", month: "January", status: "upcoming" },
    { week: 10, activity: "Weed control", month: "February", status: "upcoming" },
    { week: 16, activity: "Harvest wheat", month: "March", status: "upcoming" }
  ],
  Tomato: [
    { week: 1, activity: "Sow tomato seeds in nursery", month: "Any month", status: "completed" },
    { week: 4, activity: "Transplant seedlings", month: "Any month", status: "current" },
    { week: 6, activity: "Apply fertilizer (NPK)", month: "Any month", status: "upcoming" },
    { week: 8, activity: "Pest control spray", month: "Any month", status: "upcoming" },
    { week: 12, activity: "Harvest tomatoes", month: "Any month", status: "upcoming" }
  ]
};

const CropAdvisory = () => {
  const [selectedCrop, setSelectedCrop] = React.useState<string | null>(null);
  const [recommendations, setRecommendations] = React.useState(defaultCrops);
  const [location, setLocation] = React.useState<string | null>(null);

  // Track completed tasks
  const [completedTasks, setCompletedTasks] = React.useState<{ [key: string]: number[] }>({});

  const handleMarkCompleted = (crop: string, week: number) => {
    setCompletedTasks((prev) => {
      const updated = { ...prev };
      if (!updated[crop]) updated[crop] = [];
      if (!updated[crop].includes(week)) {
        updated[crop].push(week);
      }
      return updated;
    });
  };

  // Simulate geolocation
  const allowLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
  
          try {
            // Fetch place name from OpenStreetMap Nominatim API
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
            );
            const data = await res.json();
  
            // Extract city / village (fallback to county/state if not found)
            const place =
              data.address.city ||
              data.address.town ||
              data.address.village ||
              data.address.hamlet ||
              data.address.county ||
              data.address.state ||
              "Unknown Location";
  
            setLocation(place);
          } catch (err) {
            console.error("Error fetching location name:", err);
            setLocation("Location found, but failed to fetch name.");
          }
        },
        () => {
          setLocation("Location access denied, showing default recommendations.");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  };

  const showRecommendations = () => {
    if (location) {
      setRecommendations(locationCrops);
    } else {
      setRecommendations(defaultCrops);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Crop Advisory</h1>
          <p className="text-xl text-muted-foreground">
            Get personalized farming recommendations based on your location
          </p>
        </div>

        {/* Location Access */}
        <div className="mb-10 flex items-center space-x-4">
          <Button onClick={allowLocation} variant="outline">
            <MapPin className="h-4 w-4 mr-2" />
            Allow Location
          </Button>
          <Button onClick={showRecommendations}>
            Show Recommendations
          </Button>
        </div>

        {location && (
          <p className="text-sm mb-6 text-muted-foreground">
            📍 Current Location: {location}
          </p>
        )}

        {/* Recommendations */}
        <section className="mb-12 transition-all duration-500">
          <div className="flex items-center mb-6">
            <Sprout className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">
  {recommendations === locationCrops
    ? "Location Based Recommendations"
    : "Default Season Recommendations"}
</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {recommendations.map((crop) => (
              <Link 
              key={crop.id} 
              to={`/crop-advisory/${crop.name.toLowerCase()}`}
            >
              <Card key={crop.id} className="bg-gradient-card border-2 hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">
                  <img src={crop.image} alt="" className="w-full h-40 md:h-56 lg:h-64 object-cover rounded-lg" />
                  </div>
                  <CardTitle className="text-xl">{crop.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Yield:</span>
                    <Badge variant="secondary">{crop.yield}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium flex items-center">
                      <Droplets className="h-4 w-4 mr-1" />
                      Water:
                    </span>
                    <Badge variant={crop.waterNeed === 'High' ? 'destructive' : 'secondary'}>
                      {crop.waterNeed}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Profit:</span>
                    <Badge variant={crop.profitability === 'High' ? 'default' : 'secondary'}>
                      {crop.profitability}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Crop Calendar */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Calendar className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">Personalized Crop Calendar</h2>
          </div>
          
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>
                  {selectedCrop ? `${selectedCrop} Cultivation Timeline` : "Select a Crop"}
                </CardTitle>
                <Select onValueChange={(value) => setSelectedCrop(value)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Choose crop" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Rice">Rice</SelectItem>
                    <SelectItem value="Wheat">Wheat</SelectItem>
                    <SelectItem value="Tomato">Tomato</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>

            <CardContent>
              {selectedCrop ? (
                <div className="space-y-4">
                  {cropCalendars[selectedCrop].map((item) => {
                    const isCompleted =
                      completedTasks[selectedCrop]?.includes(item.week) ||
                      item.status === "completed";

                    return (
                      <div
                        key={item.week}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              isCompleted
                                ? "bg-success text-success-foreground"
                                : item.status === "current"
                                ? "bg-warning text-warning-foreground"
                                : "bg-secondary text-secondary-foreground"
                            }`}
                          >
                            {item.week}
                          </div>
                          <div>
                            <p className="font-medium">
                              Week {item.week}: {item.activity}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Suitable Month: {item.month}
                            </p>
                          </div>
                        </div>

                        {isCompleted ? (
                          <Badge variant="default">Completed</Badge>
                        ) : (
                          <Button
                            size="sm"
                            onClick={() => handleMarkCompleted(selectedCrop, item.week)}
                          >
                            Mark Completed
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Please select a crop to view its cultivation timeline.
                </p>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default CropAdvisory;
