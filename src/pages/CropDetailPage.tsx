import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Droplets, Sprout, Sun, Thermometer, Timer, Bug, Leaf } from "lucide-react";

const cropDetails: Record<
  string,
  {
    image: string;
    description: string;
    yield: string;
    water: string;
    temperature: string;
    season: string;
    profitability: string;
    duration: string;
    video: string;
    cultivation: string[];
    soil: string;
    pests: string[];
  }
> = {
  rice: {
    image: "/rice crop.avif",
    description: "Rice needs warm weather and irrigation.",
    yield: "2-3 tons/acre",
    water: "High",
    temperature: "20–35°C",
    season: "Kharif (monsoon)",
    profitability: "Medium",
    duration: "100–150 days",
    video: "https://www.youtube.com/embed/kxAEiHCErSA?si=1cAiB5pmDmEUp6oL",
    soil: "Clayey loam with good water retention",
    cultivation: [
      "Prepare field with puddling",
      "Transplant seedlings (20–30 days old)",
      "Maintain standing water in fields",
      "Apply fertilizers at 3 stages",
      "Harvest when grains are golden yellow"
    ],
    pests: ["Stem borer", "Brown planthopper", "Leaf folder"],
  },
  wheat: {
    image: "/wheat crop.jpg",
    description: "Wheat prefers cooler climates.",
    yield: "2-3.5 tons/acre",
    water: "Medium",
    temperature: "10–25°C",
    season: "Rabi (winter)",
    profitability: "High",
    duration: "120–150 days",
    video: "https://www.youtube.com/embed/y8vLjPctrcU?si=71kh-eoFbOAgsc9B",
    soil: "Well-drained loamy soil, neutral pH",
    cultivation: [
      "Sow seeds in November–December",
      "Irrigate at 4–5 critical stages",
      "Use nitrogen and phosphate fertilizers",
      "Weed control at 25–30 days",
      "Harvest in April when grains harden"
    ],
    pests: ["Rust", "Aphids", "Armyworm"],
  },
  maize: {
    image: "/maize crop.jpg",
    description: "Maize grows well in warm climate with moderate rainfall.",
    yield: "2-4 tons/acre",
    water: "Medium",
    temperature: "18–27°C",
    season: "Kharif (monsoon) & Rabi in some areas",
    profitability: "High",
    duration: "90–120 days",
    video: "https://www.youtube.com/embed/nfMLKP1nXK0?si=vSWZnw2s7UAv9oLN",
    soil: "Fertile loamy soil with good drainage",
    cultivation: [
      "Sow seeds directly in rows",
      "Keep 60–75 cm row spacing",
      "Apply nitrogen-rich fertilizers",
      "Weeding at 20–25 days after sowing",
      "Harvest when cobs are dry and kernels hard"
    ],
    pests: ["Stem borer", "Fall armyworm", "Shoot fly"],
  },
  
  pineapple: {
    image: "/pineapple crop.jpg",
    description: "Pineapple grows in tropical regions with high humidity.",
    yield: "10–15 tons/acre",
    water: "High (needs frequent irrigation)",
    temperature: "20–30°C",
    season: "Year-round (best planted in rainy season)",
    profitability: "Very High",
    duration: "15–18 months",
    video: "https://www.youtube.com/embed/7xXR26A-oAw?si=g-HXI4YZVkGL7ND6",
    soil: "Sandy loam with good drainage and organic matter",
    cultivation: [
      "Plant suckers or slips at 60 cm spacing",
      "Apply organic manure before planting",
      "Weed regularly and mulch soil",
      "Apply nitrogen and potash fertilizers",
      "Harvest when fruit turns golden yellow"
    ],
    pests: ["Mealybug", "Scale insect", "Nematodes"],
  },
  
  tomato: {
    image: "/tomato crop.webp",
    description: "Tomato is a short-duration crop grown widely for vegetables.",
    yield: "10–15 tons/acre",
    water: "Medium",
    temperature: "18–28°C",
    season: "Rabi & Summer",
    profitability: "High",
    duration: "90–110 days",
    video: "https://www.youtube.com/embed/FSFBPtRO4HU?si=Zw4oJt9AS-RGXOCs",
    soil: "Well-drained sandy loam soil rich in organic matter",
    cultivation: [
      "Raise nursery seedlings (25–30 days old)",
      "Transplant with 60 cm spacing",
      "Provide stakes for plant support",
      "Apply fertilizers and irrigation regularly",
      "Harvest when fruits turn red"
    ],
    pests: ["Fruit borer", "Whitefly", "Leaf miner"],
  },
  
  brinjal: {
    image: "/Brinjal crop.webp",
    description: "Brinjal (eggplant) is a popular vegetable crop.",
    yield: "8–12 tons/acre",
    water: "Medium",
    temperature: "20–30°C",
    season: "Kharif, Rabi & Summer",
    profitability: "Medium",
    duration: "120–150 days",
    video: "https://www.youtube.com/embed/Yo7YDX5RwLU?si=Sbs5i7TtiMmMk7ds",
    soil: "Fertile loamy soil with good drainage",
    cultivation: [
      "Raise nursery seedlings (30–35 days old)",
      "Transplant with 60–75 cm spacing",
      "Irrigate regularly and weed as needed",
      "Apply fertilizers at vegetative and fruiting stages",
      "Harvest fruits when they are shiny and tender"
    ],
    pests: ["Shoot borer", "Fruit borer", "Jassids"],
  },
};

export default function CropDetailPage() {
  const { cropname } = useParams();
  const crop = cropDetails[cropname];

  if (!crop) {
    return (
      <p className="text-center mt-20 text-red-500">
        ❌ No details available for {cropname}.
      </p>
    );
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <img 
            src={crop.image} 
            alt={cropname} 
            className="w-full h-64 object-cover rounded-lg mb-4" 
          />
          <CardTitle className="text-3xl capitalize">{cropname}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Overview */}
          <section>
            <h3 className="text-xl font-semibold mb-2">Overview</h3>
            <p className="text-gray-500">{crop.description}</p>
          </section>

          {/* Key Details */}
          <section className="grid sm:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold">Yield:</p>
              <Badge variant="secondary">{crop.yield}</Badge>
            </div>
            <div>
              <p className="font-semibold flex items-center"><Droplets className="h-4 w-4 mr-1" /> Water Need:</p>
              <Badge variant={crop.water === "High" ? "destructive" : "secondary"}>
                {crop.water}
              </Badge>
            </div>
            <div>
              <p className="font-semibold flex items-center"><Thermometer className="h-4 w-4 mr-1" /> Temperature:</p>
              <Badge>{crop.temperature}</Badge>
            </div>
            <div>
              <p className="font-semibold flex items-center"><Sun className="h-4 w-4 mr-1" /> Season:</p>
              <Badge>{crop.season}</Badge>
            </div>
            <div>
              <p className="font-semibold flex items-center"><Sprout className="h-4 w-4 mr-1" /> Profitability:</p>
              <Badge variant={crop.profitability === "High" ? "default" : "secondary"}>
                {crop.profitability}
              </Badge>
            </div>
            <div>
              <p className="font-semibold flex items-center"><Timer className="h-4 w-4 mr-1" /> Duration:</p>
              <Badge>{crop.duration}</Badge>
            </div>
          </section>

          {/* Soil */}
          <section>
            <h3 className="text-xl font-semibold mb-2 flex items-center">
              <Leaf className="h-5 w-5 mr-2 text-green-600" /> Soil Requirements
            </h3>
            <p className="text-gray-500">{crop.soil}</p>
          </section>

          {/* Cultivation Steps */}
          <section>
            <h3 className="text-xl font-semibold mb-2">Cultivation Practices</h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-500">
              {crop.cultivation.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </section>

          {/* Pests */}
          <section>
            <h3 className="text-xl font-semibold mb-2 flex items-center">
              <Bug className="h-5 w-5 mr-2 text-red-600" /> Common Pests & Diseases
            </h3>
            <ul className="list-disc pl-6 space-y-1 text-gray-500">
              {crop.pests.map((pest, idx) => (
                <li key={idx}>{pest}</li>
              ))}
            </ul>
          </section>

          {/* Video */}
          <section>
            <h3 className="text-xl font-semibold mb-2">How to Cultivate {cropname}</h3>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="400"
                src={crop.video}
                title={`${cropname} cultivation`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
          </section>
        </CardContent>
      </Card>
    </main>
  );
}
