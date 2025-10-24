import { Shield, Clock, Globe, DollarSign } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trusted Network",
    description: "All our doctors are verified, licensed, and regularly reviewed for quality.",
    color: "text-primary",
  },
  {
    icon: Clock,
    title: "Instant Connection",
    description: "Get matched and start your consultation within minutes, anytime.",
    color: "text-primary",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Consult in your preferred language with our diverse medical professionals.",
    color: "text-primary",
  },
  {
    icon: DollarSign,
    title: "Affordable Care",
    description: "Transparent pricing with no hidden fees. Quality healthcare for everyone.",
    color: "text-primary",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose Shifa Connect
          </h2>
          <p className="text-lg text-muted-foreground">
            Experience healthcare that puts you first
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full border border-border/50 hover:border-primary/30">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
