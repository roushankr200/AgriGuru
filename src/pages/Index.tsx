import { Link } from "react-router-dom";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sprout, 
  Bug, 
  TrendingUp, 
  CloudRain, 
  ArrowRight,
  Users,
  Award,
  MapPin
} from "lucide-react";

const featureCards = [
  {
    id: 1,
    title: "AI Disease Detection",
    description: "Instant crop disease diagnosis with 95% accuracy",
    icon: Bug,
    link: "/disease-detection",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200"
  },
  {
    id: 2,
    title: "AI Crop Recommendation", 
    description: "Get personalized farming advice based on your conditions",
    icon: Sprout,
    link: "/crop-advisory",
    color: "text-green-600",
    bgColor: "bg-green-50", 
    borderColor: "border-green-200"
  },
  {
    id: 3,
    title: "Price Prediction System",
    description: "Market insights and trends for better profits",
    icon: TrendingUp,
    link: "/marketplace",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  {
    id: 4,
    title: "Weather & Alerts",
    description: "Real-time weather updates and agricultural alerts",
    icon: CloudRain,
    link: "/weather", 
    color: "text-sky-600",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-200"
  }
];

const stats = [
  { label: "Active Farmers", value: "50K+", icon: Users },
  { label: "Crops Analyzed", value: "2M+", icon: Sprout },
  { label: "Accuracy Rate", value: "95%", icon: Award },
  { label: "Regions Covered", value: "28", icon: MapPin }
];

const Index = () => {
  const scrollToServices = () => {
    const servicesSection = document.getElementById('services-section');
    servicesSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-white overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-farming.jpg')" }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* <Badge className="mb-6 bg-white/20 text-white border-white/30 hover:bg-white/30">
              🌾 Complete Digital Farming Solution
            </Badge> */}
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Your Complete Digital 
              <span className="block text-harvest">Farming Companion</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
              From Seed to Market - Get AI-powered crop advice, disease detection, 
              weather alerts, and direct market access, all in your local language
            </p>

            <div className="flex justify-center mb-12">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
                onClick={scrollToServices}
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <IconComponent className="h-8 w-8 mx-auto mb-2 text-white/80" />
                    <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                    <p className="text-sm text-white/80">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Section */}
      <section id="services-section" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Everything You Need for Smart Farming
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive agricultural tools powered by AI and data science to maximize your farm's potential
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <Card 
                  key={card.id} 
                  className={`group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${card.borderColor} ${card.bgColor}/30 hover:scale-105`}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto rounded-2xl ${card.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`h-8 w-8 ${card.color}`} />
                    </div>
                    <CardTitle className="text-xl font-bold">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                      {card.description}
                    </p>
                    <Link to={card.link}>
                      <Button className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        Explore Now
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* API Integration Notice */}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              How AgriGuru Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, powerful tools designed specifically for farmers
            </p>
          </div> 

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-hero flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Upload & Analyze</h3>
              <p className="text-muted-foreground">
                Take photos of your crops, upload them for instant AI analysis, or input your farm data for personalized recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-hero flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Get Insights</h3>
              <p className="text-muted-foreground">
                Receive detailed analysis, disease detection results, market prices, weather forecasts, and actionable recommendations.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-hero flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Take Action</h3>
              <p className="text-muted-foreground">
                Implement treatment plans, optimize planting decisions, time your market sales, and protect your crops from weather risks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join thousands of farmers who are already using AI-powered insights to increase their yields and profits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
            onClick={scrollToServices}>
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="h-10 w-10 rounded-lg bg-white flex items-center justify-center mr-3">
              <Sprout className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-2xl">AgriGuru</span>
          </div>
          <p className="text-primary-foreground/80 mb-4">
            Empowering farmers with AI-powered agricultural solutions
          </p>
          <p className="text-sm text-primary-foreground/60">
            © 2025 AgriGuru. Built for farmers, by technology enthusiasts.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;