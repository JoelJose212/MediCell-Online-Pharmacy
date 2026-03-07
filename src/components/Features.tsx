import { Upload, Truck, Clock, Shield, Pill, HeartPulse } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Upload,
      title: "Easy Prescription Upload",
      description: "Simply snap a photo or upload your prescription. Our pharmacists will verify and process it quickly.",
    },
    {
      icon: Truck,
      title: "Fast Home Delivery",
      description: "Get your medicines delivered to your doorstep within 24-48 hours. Free delivery on orders over $50.",
    },
    {
      icon: Clock,
      title: "24/7 Pharmacist Support",
      description: "Our licensed pharmacists are available round the clock to answer your health queries.",
    },
    {
      icon: Shield,
      title: "100% Genuine Medicines",
      description: "All medicines are sourced directly from authorized distributors. Quality guaranteed.",
    },
    {
      icon: Pill,
      title: "Wide Medicine Range",
      description: "From prescription drugs to OTC medicines, health supplements, and personal care products.",
    },
    {
      icon: HeartPulse,
      title: "Health Monitoring",
      description: "Set reminders for your medications and track your health journey with our app.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Your Trusted Healthcare Partner
          </h2>
          <p className="text-muted-foreground text-lg">
            We're committed to making healthcare accessible, affordable, and convenient for everyone.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-card p-8 rounded-2xl border border-border card-elevated animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
