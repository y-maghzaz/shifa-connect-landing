import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    specialty: "General Practitioner",
    image: doctor1,
    available: true,
    languages: ["English", "French"],
    experience: "12 years",
  },
  {
    name: "Dr. Michael Chen",
    specialty: "Internal Medicine",
    image: doctor2,
    available: true,
    languages: ["English", "Mandarin"],
    experience: "15 years",
  },
  {
    name: "Dr. Amira Hassan",
    specialty: "Dermatologist",
    image: doctor3,
    available: false,
    languages: ["English", "Arabic", "French"],
    experience: "10 years",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Pediatrician",
    image: doctor4,
    available: true,
    languages: ["English", "Spanish"],
    experience: "18 years",
  },
];

const DoctorShowcase = () => {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Meet Our Doctors
          </h2>
          <p className="text-lg text-muted-foreground">
            Experienced, certified professionals ready to help you
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300">
                {/* Doctor Image */}
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/10">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Availability Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={doctor.available ? "default" : "secondary"}
                      className={`${
                        doctor.available
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      } flex items-center gap-1`}
                    >
                      <div
                        className={`h-2 w-2 rounded-full ${
                          doctor.available ? "bg-white animate-pulse" : "bg-muted-foreground"
                        }`}
                      />
                      {doctor.available ? "Available" : "Offline"}
                    </Badge>
                  </div>
                </div>

                {/* Doctor Info */}
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg mb-1 flex items-center gap-2">
                      {doctor.name}
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    </h3>
                    <p className="text-primary text-sm font-medium">
                      {doctor.specialty}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Experience:</span>
                      {doctor.experience}
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="font-medium text-foreground">Languages:</span>
                      <span>{doctor.languages.join(", ")}</span>
                    </p>
                  </div>

                  <Button
                    className="w-full rounded-xl"
                    variant={doctor.available ? "default" : "secondary"}
                    disabled={!doctor.available}
                  >
                    {doctor.available ? "Book Consultation" : "Unavailable"}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorShowcase;
