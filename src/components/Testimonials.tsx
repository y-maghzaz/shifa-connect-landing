import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Emma Roberts",
    role: "Patient",
    content: "Found a specialist in minutes when I needed urgent care. The process was smooth and the doctor was incredibly professional. Highly recommend!",
    rating: 5,
    location: "London, UK",
  },
  {
    name: "Marcus Johnson",
    role: "Patient",
    content: "As a parent, having 24/7 access to pediatricians gives me peace of mind. The consultation was thorough and the advice was practical.",
    rating: 5,
    location: "Toronto, Canada",
  },
  {
    name: "Laila Ahmed",
    role: "Patient",
    content: "Being able to consult in my native language made all the difference. The doctors are knowledgeable and truly care about their patients.",
    rating: 5,
    location: "Dubai, UAE",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-lg text-muted-foreground">
            Real stories from real patients
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full border border-border/50">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-primary text-primary"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
