import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Camera, AlertTriangle, CheckCircle, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data - TODO: Replace with AI model integration
const mockDiseaseResults = [
  {
    cropName: "Corn",
    disease: "Ear Rot",
    confidence: 94,
    severity: "Moderate",
    description: "Fungal disease causing dark spots on leaves and stems"
  },
  {
    cropName: "Corn", 
    disease: "Ear Rot",
    confidence: 23,
    severity: "Severe",
    description: "Another possible fungal infection"
  }
];

const treatmentRecommendations = {
  organic: [
    "Apply neem oil spray (5ml per liter water)",
    "Use copper-based fungicide",
    "Improve air circulation around plants",
    "Remove affected leaves immediately"
  ],
  chemical: [
    "Apply Mancozeb 75% WP (2g per liter)",
    "Use Propiconazole 25% EC (1ml per liter)",
    "Chlorothalonil spray every 7-10 days"
  ],
  preventive: [
    "Maintain proper plant spacing",
    "Water at soil level, avoid wetting leaves", 
    "Use resistant varieties",
    "Crop rotation with non-solanaceous crops"
  ]
};

const diseaseHistory = [
  { date: "2024-01-15", crop: "Tomato", disease: "Early Blight", status: "Treated" },
  { date: "2024-01-10", crop: "Rice", disease: "Blast", status: "Monitoring" },
  { date: "2024-01-05", crop: "Wheat", disease: "Rust", status: "Resolved" }
];

const DiseaseDetection = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      toast({
        title: "Image uploaded",
        description: "Ready for disease analysis",
      });
    }
  };

  const handleAnalyze = () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload an image first",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    // Mock API call delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
      toast({
        title: "Analysis complete",
        description: "Disease detection results are ready",
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">AI Disease Detection</h1>
          <p className="text-xl text-muted-foreground">
            Upload a photo of your crop for instant disease diagnosis and treatment recommendations
          </p>
        </div>

        {/* Upload Interface */}
        <section className="mb-12">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Camera className="h-5 w-5 mr-2" />
                Upload Crop Photo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                {selectedImage ? (
                  <div className="space-y-4">
                    <div className="text-green-600">
                      <CheckCircle className="h-12 w-12 mx-auto mb-2" />
                      <p className="font-medium">Image ready for analysis</p>
                      <p className="text-sm text-muted-foreground">{selectedImage.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="h-12 w-12 mx-auto text-muted-foreground" />
                    <div>
                      <p className="text-lg font-medium">Upload or take a photo</p>
                      <p className="text-sm text-muted-foreground">
                        Take a clear photo of affected crop parts for best results
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload">
                    <Button asChild className="w-full">
                      <span>
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Image
                      </span>
                    </Button>
                  </label>
                </div>
                <div className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Camera className="h-4 w-4 mr-2" />
                    Take Photo
                  </Button>
                </div>
              </div>

              <Button 
                onClick={handleAnalyze}
                disabled={!selectedImage || isAnalyzing}
                className="w-full"
                size="lg"
              >
                {isAnalyzing ? "Analyzing..." : "Analyze Disease"}
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Results Section */}
        {showResults && (
          <>
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <AlertTriangle className="h-6 w-6 text-warning mr-2" />
                Diagnosis Results
              </h2>
              
              <div className="grid gap-6">
                {mockDiseaseResults.map((result, index) => (
                  <Card key={index} className={`border-l-4 ${
                    index === 0 ? 'border-l-warning' : 'border-l-muted'
                  }`}>
                    <CardContent className="pt-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold">{result.disease}</h3>
                          <p className="text-muted-foreground">in {result.cropName}</p>
                        </div>
                        <div className="flex flex-col sm:items-end space-y-2 mt-4 sm:mt-0">
                          <Badge variant={result.confidence > 70 ? "default" : "secondary"}>
                            {result.confidence}% Confidence
                          </Badge>
                          <Badge variant={result.severity === 'Severe' ? 'destructive' : 'secondary'}>
                            {result.severity}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{result.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Treatment Recommendations */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Treatment Recommendations</h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border-green-200 bg-green-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-green-700">
                      ✅ Organic Treatment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {treatmentRecommendations.organic.map((treatment, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-orange-200 bg-orange-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-orange-700">
                      💊 Chemical Treatment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {treatmentRecommendations.chemical.map((treatment, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="text-orange-600 mr-2">•</span>
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-blue-200 bg-blue-50/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-blue-700">
                      🚫 Preventive Measures
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {treatmentRecommendations.preventive.map((treatment, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          {treatment}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Informational Video */}
         <section className="mb-12 mt-12">
          <h2 className="text-2xl font-bold mb-4 text-center">Watch Video to Know How to Do It</h2>
          <div className="flex justify-center">
            <video 
              className="rounded-lg shadow-lg max-w-3xl w-full"
              controls
              poster="/video-thumbnail.jpg" // optional thumbnail before play
            >
              <source src="/demo-video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>
          </>
        )}

        {/* Expert Consultation */}
        <section>
          <Card className="bg-gradient-card border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2" />
                Need Expert Help?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Get personalized advice from agricultural experts for complex disease issues.
              </p>
              <Button className="w-full sm:w-auto">
                Consult Agricultural Expert
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
};

export default DiseaseDetection;