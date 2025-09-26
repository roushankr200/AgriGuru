import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  CloudRain, 
  Sun, 
  Cloud, 
  AlertTriangle, 
  Droplets, 
  MapPin,
  Bell
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// ================== MOCK DATA ==================
const weatherDataByLocation: Record<string, any> = {
  "Delhi": {
    weeklyForecast: [
      { day: "Today", date: "Sep 13", temp: "34°/25°", condition: "Sunny", icon: Sun, rain: 0 },
      { day: "Tomorrow", date: "Sep 14", temp: "35°/26°", condition: "Partly Cloudy", icon: Cloud, rain: 15 },
    ],
    rainfallData: [
      { date: "Sep 13", rainfall: 0 },
      { date: "Sep 14", rainfall: 2 },
    ],
    alerts: [
      { id: 1, type: "warning", title: "Heavy Rainfall Alert", message: "Rain expected.", severity: "High", issued: "1h ago" }
    ],
    seasonalTips: ["Ensure drainage in fields", "Protect stored grains"]
  },
  "Mumbai": {
    weeklyForecast: [
      { day: "Today", date: "Sep 13", temp: "30°/26°", condition: "Rainy", icon: CloudRain, rain: 85 },
      { day: "Tomorrow", date: "Sep 14", temp: "29°/25°", condition: "Heavy Rain", icon: CloudRain, rain: 95 },
    ],
    rainfallData: [
      { date: "Sep 13", rainfall: 35 },
      { date: "Sep 14", rainfall: 65 },
    ],
    alerts: [
      { id: 1, type: "warning", title: "Flood Risk Alert", message: "Waterlogging risk.", severity: "High", issued: "30m ago" }
    ],
    seasonalTips: ["Store harvested crops safely", "Maintain field bunds"]
  },
  "Jirania, Agartala": {
    weeklyForecast: [
      { day: "Today", date: "Sep 13", temp: "29°/24°", condition: "Cloudy", icon: Cloud, rain: 20 },
      { day: "Tomorrow", date: "Sep 14", temp: "28°/23°", condition: "Rainy", icon: CloudRain, rain: 70 },
    ],
    rainfallData: [
      { date: "Sep 13", rainfall: 12 },
      { date: "Sep 14", rainfall: 40 },
    ],
    alerts: [
      { id: 1, type: "info", title: "Moderate Rainfall", message: "Expect steady showers tomorrow.", severity: "Medium", issued: "2h ago" }
    ],
    seasonalTips: ["Use raised beds for crops", "Plan irrigation carefully"]
  }
};

const availableLocations = Object.keys(weatherDataByLocation);

// ================== COMPONENT ==================
const Weather = () => {
  const [location, setLocation] = useState<string>(availableLocations[0]); // default Delhi
  const [notifications, setNotifications] = useState<boolean>(true);

  const data = weatherDataByLocation[location] ?? null;

  const handleQuickSelect = (val: string) => {
    setLocation(val);
  };

  const handleUseMyLocation = () => {
    setLocation("Jirania, Agartala");
  };

  const alerts = data?.alerts ?? [];
  const weeklyForecast = data?.weeklyForecast ?? [];
  const rainfallData = data?.rainfallData ?? [];
  const seasonalTips = data?.seasonalTips ?? [];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Weather & Alerts</h1>
          <p className="text-xl text-muted-foreground">
            Stay updated with forecasts, rainfall predictions, and agricultural alerts
          </p>
        </div>

        {/* Location Settings */}
        <section className="mb-8">
          <Card className="max-w-3xl">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Location Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4 items-end">
                {/* Quick select */}
                <div>
                  <Label className="text-sm">Select Location</Label>
                  <Select onValueChange={handleQuickSelect} value={location}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLocations.map((loc) => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Buttons */}
                <div className="flex gap-2">
                  <Button className="flex-1" variant="secondary" onClick={handleUseMyLocation}>
                    Use My Location
                  </Button>
                  <Button 
                    variant={notifications ? "default" : "outline"}
                    onClick={() => setNotifications((s) => !s)}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    {notifications ? "Alerts On" : "Alerts Off"}
                  </Button>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                Current selection: <strong>{location}</strong>
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Alerts */}
        {notifications && alerts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <AlertTriangle className="h-6 w-6 text-warning mr-2" />
              Active Alerts
            </h2>
            <div className="space-y-4">
              {alerts.map((alert: any) => (
                <Card key={alert.id} className={`border-l-4 ${
                  alert.type === 'warning' ? 'border-l-warning bg-warning/5' : 'border-l-blue-500 bg-blue-50/50'
                }`}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between mb-3">
                      <h3 className="text-lg font-bold">{alert.title}</h3>
                      <Badge variant={alert.severity === 'High' ? 'destructive' : 'secondary'}>
                        {alert.severity}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">{alert.message}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Forecast */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <Sun className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">Weather Forecast — {location}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {weeklyForecast.map((forecast: any, index: number) => {
              const IconComponent = forecast.icon;
              return (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <p className="font-bold text-lg">{forecast.day}</p>
                    <p className="text-sm text-muted-foreground mb-3">{forecast.date}</p>
                    <IconComponent className="h-8 w-8 mx-auto mb-3" />
                    <p className="font-bold text-lg">{forecast.temp}</p>
                    <p className="text-sm text-muted-foreground">{forecast.condition}</p>
                    <div className="flex items-center justify-center mt-2">
                      <Droplets className="h-4 w-4 text-blue-500 mr-1" />
                      <span className="text-sm">{forecast.rain}%</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Rainfall */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <CloudRain className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">Rainfall Predictions — {location}</h2>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Rainfall Forecast (mm)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rainfallData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`${value}mm`, 'Rainfall']} />
                    <Bar dataKey="rainfall" fill="hsl(var(--sky-blue))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Seasonal Tips */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Seasonal Agricultural Advisories — {location}</h2>
          <Card>
            <CardContent>
              <ul className="space-y-3">
                {seasonalTips.map((tip: string, index: number) => (
                  <li key={index} className="flex items-start">
                    <span className="text-primary mr-2">•</span>
                    <span className="text-sm">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Weather;
