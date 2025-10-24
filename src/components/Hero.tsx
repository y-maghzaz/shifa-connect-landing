import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Search, MessageSquare } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [symptoms, setSymptoms] = useState("");

  const handleFindDoctor = () => {
    console.log("Finding doctor for symptoms:", symptoms);
  };

  const handleTalkToGP = () => {
    console.log("Starting consultation with general practitioner");
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-primary/10" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Find the Right Doctor
            <span className="block text-primary mt-2">in Seconds</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Describe your symptoms — we match you instantly with a trusted, verified doctor.
            Fast, secure, and professional consultations from the comfort of home.
          </p>

          {/* Symptom Input */}
          <div className="max-w-2xl mx-auto space-y-4 pt-6">
            <div className="relative">
              <Textarea
                placeholder="Describe your issue or symptoms..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="min-h-[120px] text-base resize-none rounded-2xl border-2 focus:border-primary shadow-card"
              />
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={handleFindDoctor}
                className="text-lg px-8 py-6 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <Search className="mr-2 h-5 w-5" />
                Find a Doctor
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={handleTalkToGP}
                className="text-lg px-8 py-6 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 border-2"
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Talk to a General Practitioner
              </Button>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Available 24/7</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Verified Doctors</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
