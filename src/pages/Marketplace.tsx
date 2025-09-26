import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingUp, TrendingDown, Calculator, MapPin, IndianRupee } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// ------------------- Mock Data -------------------
const states = ["Delhi", "Uttar Pradesh", "Maharashtra", "Punjab"];

const mockPriceData: Record<string, Record<string, { date: string; price: number; trend: "up" | "down"; change: string }[]>> = {
  Delhi: {
    Rice: [
      { date: "01 September 2025", price: 2300, trend: "down", change: "-5.2%" },
      { date: "05 September 2025", price: 950, trend: "down", change: "-7.8%" },
      { date: "10 September 2025", price: 1800, trend: "up", change: "+8.9%" },
      { date: "15 September 2025", price: 1200, trend: "down", change: "-6.4%" },
      { date: "20 September 2025", price: 2100, trend: "up", change: "+9.5%" },
    ],
    Wheat: [
      { date: "01 September 2025", price: 1400, trend: "down", change: "-4.2%" },
      { date: "05 September 2025", price: 2300, trend: "up", change: "+7.6%" },
      { date: "10 September 2025", price: 1000, trend: "down", change: "-8.1%" },
      { date: "15 September 2025", price: 1950, trend: "up", change: "+6.3%" },
      { date: "20 September 2025", price: 850, trend: "down", change: "-7.5%" },
    ],
    Maize: [
      { date: "01 September 2025", price: 1600, trend: "up", change: "+4.2%" },
      { date: "05 September 2025", price: 1500, trend: "down", change: "-3.1%" },
      { date: "10 September 2025", price: 1700, trend: "up", change: "+5.8%" },
      { date: "15 September 2025", price: 1550, trend: "down", change: "-2.5%" },
      { date: "20 September 2025", price: 1800, trend: "up", change: "+6.7%" },
    ],
    Sugarcane: [
      { date: "01 September 2025", price: 2900, trend: "up", change: "+2.5%" },
      { date: "05 September 2025", price: 2800, trend: "down", change: "-3.0%" },
      { date: "10 September 2025", price: 3100, trend: "up", change: "+5.7%" },
      { date: "15 September 2025", price: 2950, trend: "down", change: "-2.1%" },
      { date: "20 September 2025", price: 3200, trend: "up", change: "+7.0%" },
    ],
    Cotton: [
      { date: "01 September 2025", price: 4800, trend: "down", change: "-1.8%" },
      { date: "05 September 2025", price: 5000, trend: "up", change: "+4.2%" },
      { date: "10 September 2025", price: 4700, trend: "down", change: "-3.5%" },
      { date: "15 September 2025", price: 5100, trend: "up", change: "+6.1%" },
      { date: "20 September 2025", price: 4950, trend: "down", change: "-2.9%" },
    ],
  },

  "Uttar Pradesh": {
    Rice: [
      { date: "01 September 2025", price: 1200, trend: "down", change: "-3.2%" },
      { date: "05 September 2025", price: 2400, trend: "up", change: "+9.9%" },
      { date: "10 September 2025", price: 880, trend: "down", change: "-10.5%" },
      { date: "15 September 2025", price: 1700, trend: "up", change: "+7.4%" },
      { date: "20 September 2025", price: 900, trend: "down", change: "-6.7%" },
    ],
    Wheat: [
      { date: "01 September 2025", price: 2100, trend: "down", change: "-4.1%" },
      { date: "05 September 2025", price: 1200, trend: "down", change: "-5.8%" },
      { date: "10 September 2025", price: 2300, trend: "up", change: "+8.6%" },
      { date: "15 September 2025", price: 950, trend: "down", change: "-9.3%" },
      { date: "20 September 2025", price: 1850, trend: "up", change: "+6.5%" },
    ],
    Maize: [
      { date: "01 September 2025", price: 1400, trend: "down", change: "-2.1%" },
      { date: "05 September 2025", price: 1550, trend: "up", change: "+4.7%" },
      { date: "10 September 2025", price: 1300, trend: "down", change: "-3.8%" },
      { date: "15 September 2025", price: 1600, trend: "up", change: "+6.1%" },
      { date: "20 September 2025", price: 1500, trend: "down", change: "-2.9%" },
    ],
    Sugarcane: [
      { date: "01 September 2025", price: 2800, trend: "up", change: "+3.5%" },
      { date: "05 September 2025", price: 2700, trend: "down", change: "-2.1%" },
      { date: "10 September 2025", price: 3000, trend: "up", change: "+6.0%" },
      { date: "15 September 2025", price: 2900, trend: "down", change: "-2.8%" },
      { date: "20 September 2025", price: 3100, trend: "up", change: "+7.2%" },
    ],
    Cotton: [
      { date: "01 September 2025", price: 4600, trend: "down", change: "-2.5%" },
      { date: "05 September 2025", price: 4900, trend: "up", change: "+5.1%" },
      { date: "10 September 2025", price: 4700, trend: "down", change: "-3.4%" },
      { date: "15 September 2025", price: 5000, trend: "up", change: "+6.0%" },
      { date: "20 September 2025", price: 4850, trend: "down", change: "-2.9%" },
    ],
  },

  Maharashtra: {
    Rice: [
      { date: "01 September 2025", price: 2200, trend: "up", change: "+6.4%" },
      { date: "05 September 2025", price: 1100, trend: "down", change: "-7.2%" },
      { date: "10 September 2025", price: 1900, trend: "up", change: "+5.6%" },
      { date: "15 September 2025", price: 850, trend: "down", change: "-8.8%" },
      { date: "20 September 2025", price: 2400, trend: "up", change: "+9.1%" },
    ],
    Wheat: [
      { date: "01 September 2025", price: 1350, trend: "down", change: "-3.4%" },
      { date: "05 September 2025", price: 2250, trend: "up", change: "+8.7%" },
      { date: "10 September 2025", price: 900, trend: "down", change: "-9.5%" },
      { date: "15 September 2025", price: 1800, trend: "up", change: "+7.2%" },
      { date: "20 September 2025", price: 1200, trend: "down", change: "-5.6%" },
    ],
    Maize: [
      { date: "01 September 2025", price: 1500, trend: "up", change: "+2.8%" },
      { date: "05 September 2025", price: 1400, trend: "down", change: "-3.5%" },
      { date: "10 September 2025", price: 1600, trend: "up", change: "+5.0%" },
      { date: "15 September 2025", price: 1450, trend: "down", change: "-2.1%" },
      { date: "20 September 2025", price: 1700, trend: "up", change: "+6.2%" },
    ],
    Sugarcane: [
      { date: "01 September 2025", price: 2850, trend: "up", change: "+3.1%" },
      { date: "05 September 2025", price: 2750, trend: "down", change: "-2.4%" },
      { date: "10 September 2025", price: 3050, trend: "up", change: "+6.0%" },
      { date: "15 September 2025", price: 2950, trend: "down", change: "-2.8%" },
      { date: "20 September 2025", price: 3150, trend: "up", change: "+6.8%" },
    ],
    Cotton: [
      { date: "01 September 2025", price: 4700, trend: "down", change: "-2.0%" },
      { date: "05 September 2025", price: 4950, trend: "up", change: "+5.3%" },
      { date: "10 September 2025", price: 4750, trend: "down", change: "-3.1%" },
      { date: "15 September 2025", price: 5050, trend: "up", change: "+6.3%" },
      { date: "20 September 2025", price: 4900, trend: "down", change: "-2.5%" },
    ],
  },

  Punjab: {
    Rice: [
      { date: "01 September 2025", price: 2100, trend: "down", change: "-3.8%" },
      { date: "05 September 2025", price: 950, trend: "down", change: "-8.4%" },
      { date: "10 September 2025", price: 2300, trend: "up", change: "+9.2%" },
      { date: "15 September 2025", price: 1200, trend: "down", change: "-6.1%" },
      { date: "20 September 2025", price: 1750, trend: "up", change: "+5.9%" },
    ],
    Wheat: [
      { date: "01 September 2025", price: 2400, trend: "up", change: "+10.0%" },
      { date: "05 September 2025", price: 1000, trend: "down", change: "-9.2%" },
      { date: "10 September 2025", price: 1850, trend: "up", change: "+6.8%" },
      { date: "15 September 2025", price: 800, trend: "down", change: "-8.7%" },
      { date: "20 September 2025", price: 2200, trend: "up", change: "+8.9%" },
    ],
    Maize: [
      { date: "01 September 2025", price: 1450, trend: "down", change: "-2.5%" },
      { date: "05 September 2025", price: 1600, trend: "up", change: "+4.8%" },
      { date: "10 September 2025", price: 1400, trend: "down", change: "-3.7%" },
      { date: "15 September 2025", price: 1650, trend: "up", change: "+5.9%" },
      { date: "20 September 2025", price: 1550, trend: "down", change: "-2.4%" },
    ],
    Sugarcane: [
      { date: "01 September 2025", price: 2950, trend: "up", change: "+3.0%" },
      { date: "05 September 2025", price: 2850, trend: "down", change: "-2.6%" },
      { date: "10 September 2025", price: 3100, trend: "up", change: "+6.1%" },
      { date: "15 September 2025", price: 3000, trend: "down", change: "-2.2%" },
      { date: "20 September 2025", price: 3200, trend: "up", change: "+6.5%" },
    ],
    Cotton: [
      { date: "01 September 2025", price: 4750, trend: "down", change: "-2.3%" },
      { date: "05 September 2025", price: 5000, trend: "up", change: "+5.6%" },
      { date: "10 September 2025", price: 4800, trend: "down", change: "-3.0%" },
      { date: "15 September 2025", price: 5100, trend: "up", change: "+6.2%" },
      { date: "20 September 2025", price: 4950, trend: "down", change: "-2.8%" },
    ],
  },
};


// Mock nearby mandi data
const nearbyMandis = [
  { name: "Delhi Azadpur Mandi", distance: "15 km", price: 2150, status: "Open" },
  { name: "Ghaziabad Mandi", distance: "28 km", price: 2100, status: "Open" },
  { name: "Noida Sector 11", distance: "32 km", price: 2200, status: "Closed" },
  { name: "Meerut Mandi", distance: "45 km", price: 2080, status: "Open" },
];

// ------------------- Component -------------------
const Marketplace = () => {
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD format
  const [selectedCrop, setSelectedCrop] = useState("Rice");
  const [selectedState, setSelectedState] = useState("Delhi");
  const [selectedDate, setSelectedDate] = useState(today);
  const [estimatedYield, setEstimatedYield] = useState<number | null>(null);
  const [landArea, setLandArea] = useState<number | "">("");
const [landUnit, setLandUnit] = useState<"acre" | "hectare">("acre");
const [soilType, setSoilType] = useState("");
const [fertilizerLevel, setFertilizerLevel] = useState("");
const [rainfall, setRainfall] = useState("");
const [cropCondition, setCropCondition] = useState("");
const [estimatedRevenue, setEstimatedRevenue] = useState<number | null>(null);

// const cropPrices: Record<string, number> = {
//   wheat: 2000,
//   rice: 1800,
//   maize: 1500,
//   sugarcane: 3000,
//   cotton: 5000,
// };

const cropYieldData: Record<
  string,
  { avgYieldPerAcre: number; pricePerTon: number }
> = {
  Rice: { avgYieldPerAcre: 3.5, pricePerTon: 20000 },   // tons/acre, ₹ per ton
  Wheat: { avgYieldPerAcre: 3.0, pricePerTon: 18000 },
  Maize: { avgYieldPerAcre: 2.8, pricePerTon: 15000 },
  Sugarcane: { avgYieldPerAcre: 40, pricePerTon: 3000 },
  Cotton: { avgYieldPerAcre: 1.5, pricePerTon: 60000 },
};


  // Find current price for selected crop, state, and date
  const currentCropData = mockPriceData[selectedState]?.[selectedCrop] || [];
  const currentCropPrice = currentCropData.find((entry) => entry.date === selectedDate);

  // For trend chart, just show all data points for selected crop & state
  const priceHistory = currentCropData;

  const calculateYield = () => {
    if (!landArea || !selectedCrop) return;
  
    // ✅ Use independent dataset
    const cropData = cropYieldData[selectedCrop];
    if (!cropData) return;
  
    let baseYield = landUnit === "acre" 
      ? cropData.avgYieldPerAcre 
      : cropData.avgYieldPerAcre * 2.47; // convert acre → hectare approx.
  
    // Soil adjustments
    if (soilType === "loamy") baseYield += 0.5;
    if (soilType === "clay") baseYield -= 0.2;
    if (soilType === "sandy") baseYield -= 0.4;
  
    // Fertilizer adjustments
    if (fertilizerLevel === "high") baseYield += 0.7;
    if (fertilizerLevel === "low") baseYield -= 0.3;
  
    // Rainfall
    if (rainfall === "low") baseYield -= 0.5;
    if (rainfall === "high") baseYield += 0.3;
  
    // Crop condition
    if (cropCondition === "poor") baseYield -= 1;
    if (cropCondition === "good") baseYield += 0.5;
  
    // Final yield & revenue
    const yieldEstimate = baseYield * Number(landArea);
    const revenueEstimate = yieldEstimate * cropData.pricePerTon;
  
    setEstimatedYield(yieldEstimate);
    setEstimatedRevenue(revenueEstimate);
  };  

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Price Prediction System</h1>
          <p className="text-xl text-muted-foreground">
            Get real-time market rates, price trends, and yield predictions for better farming decisions
          </p>
        </div>

        {/* Current Market Rates */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <IndianRupee className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">Current Market Rates</h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 mb-6">
            {/* Crop Selector */}
            <div>
              <Label>Select Crop:</Label>
              <Select value={selectedCrop} onValueChange={setSelectedCrop}>
                <SelectTrigger className="w-48 mt-2">
                  <SelectValue placeholder="Choose a crop" />
                </SelectTrigger>
                <SelectContent>
                  {Object.keys(mockPriceData[selectedState] || {}).map((crop) => (
                    <SelectItem key={crop} value={crop}>
                      {crop}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* State Selector */}
            <div>
              <Label>Select State:</Label>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="w-48 mt-2">
                  <SelectValue placeholder="Choose a state" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date Picker */}
            <div>
              <Label>Select Date:</Label>
              <Input
                type="date"
                className="w-48 mt-2"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
  {[currentCropData[currentCropData.length - 1]].map((entry) => (
    <Card
      key={entry.date}
      className={`${
        entry.date === selectedDate ? "ring-2 ring-primary" : ""
      } hover:shadow-lg transition-shadow`}
    >
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-lg">{selectedCrop}</h3>
          {entry.trend === "up" ? (
            <TrendingUp className="h-5 w-5 text-green-600" />
          ) : (
            <TrendingDown className="h-5 w-5 text-red-600" />
          )}
        </div>
        <p className="text-2xl font-bold text-primary">₹{entry.price}</p>
        <p className="text-sm text-muted-foreground">per quintal</p>
        <Badge
          variant={entry.trend === "up" ? "default" : "destructive"}
          className="mt-2"
        >
          {entry.change}
        </Badge>
        <p className="text-sm pt-2">{entry.date}</p>
      </CardContent>
    </Card>
  ))}
</div>

        </section>

        {/* Price Trend Analysis */}
        <section className="mb-12">
          <div className="flex items-center mb-6">
            <TrendingUp className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">
              Price Trend Analysis - {selectedCrop} ({selectedState})
            </h2>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>30-Day Price Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={priceHistory}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value}`, 'Price per quintal']} />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Yield Prediction Calculator */}
<section className="mb-12">
  <div className="flex items-center mb-6">
    <Calculator className="h-6 w-6 text-primary mr-2" />
    <h2 className="text-2xl font-bold">Yield Prediction Calculator</h2>
  </div>

  <Card className="max-w-2xl">
    <CardHeader>
      <CardTitle>Estimate Your Harvest</CardTitle>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Land Area */}
        <div>
          <Label htmlFor="land-area">Land Area</Label>
          <Input
            id="land-area"
            type="number"
            placeholder="Enter area in acres"
            value={landArea}
            onChange={(e) => setLandArea(e.target.value)}
          />
        </div>

        {/* Crop Selection */}
        <div>
          <Label htmlFor="crop">Select Crop</Label>
          <select
            id="crop"
            className="w-full border rounded px-2 py-2"
            value={selectedCrop}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setSelectedCrop(e.target.value)
            }
          >
            <option value="">-- Select Crop --</option>
            {Object.keys(cropYieldData).map((crop) => (
              <option key={crop} value={crop}>
                {crop}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Calculate Button */}
      <Button
        onClick={() => {
          if (landArea && selectedCrop) {
            const { avgYieldPerAcre, pricePerTon } =
              cropYieldData[selectedCrop];
            const yieldEstimate = parseFloat(landArea) * avgYieldPerAcre;
            const revenueEstimate = yieldEstimate * pricePerTon;
            setEstimatedYield(yieldEstimate);
            setEstimatedRevenue(revenueEstimate);
          }
        }}
        className="w-full"
        disabled={!landArea || !selectedCrop}
      >
        Calculate Estimated Yield
      </Button>

      {/* Results */}
      {estimatedYield !== null && estimatedRevenue !== null && (
        <div className="p-6 bg-gradient-card border rounded-lg">
          <h3 className="text-xl font-bold mb-4">Estimated Results</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-3xl font-bold text-primary">
                {estimatedYield.toFixed(1)} tons
              </p>
              <p className="text-muted-foreground">Estimated Yield</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-green-600">
                ₹{estimatedRevenue.toLocaleString()}
              </p>
              <p className="text-muted-foreground">Estimated Revenue</p>
            </div>
          </div>
        </div>
      )}
    </CardContent>
  </Card>
</section>




        {/* Nearby Mandi Prices */}
        <section>
          <div className="flex items-center mb-6">
            <MapPin className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-2xl font-bold">Nearby Mandi Prices</h2>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Local Market Rates for {selectedCrop}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Mandi Name</th>
                      <th className="text-left py-3 px-2">Distance</th>
                      <th className="text-left py-3 px-2">Price (₹/quintal)</th>
                      <th className="text-left py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nearbyMandis.map((mandi, index) => (
                      <tr key={index} className="border-b">
                        <td className="py-3 px-2 font-medium">{mandi.name}</td>
                        <td className="py-3 px-2">{mandi.distance}</td>
                        <td className="py-3 px-2 font-bold text-primary">₹{mandi.price}</td>
                        <td className="py-3 px-2">
                          <Badge variant={mandi.status === 'Open' ? 'default' : 'secondary'}>
                            {mandi.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default Marketplace;
