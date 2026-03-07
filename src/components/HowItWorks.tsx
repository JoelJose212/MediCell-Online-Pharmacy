import { Upload, Search, CreditCard, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

const HowItWorks = () => {
  const steps = [
    {
      icon: Upload,
      step: "01",
      title: "Upload Prescription",
      description: "Take a clear photo of your prescription or upload the file directly.",
    },
    {
      icon: Search,
      step: "02",
      title: "Verification",
      description: "Our licensed pharmacists verify your prescription within minutes.",
    },
    {
      icon: CreditCard,
      step: "03",
      title: "Easy Payment",
      description: "Pay securely online or choose cash on delivery for your convenience.",
    },
    {
      icon: Truck,
      step: "04",
      title: "Fast Delivery",
      description: "Receive your medicines at your doorstep within 24-48 hours.",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Get Your Medicines in 4 Easy Steps
          </h2>
          <p className="text-muted-foreground text-lg">
            Ordering your medicines has never been easier. Follow these simple steps.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step number */}
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                    <step.icon className="h-9 w-9 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent text-accent-foreground text-sm font-bold flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button variant="hero" size="xl">
            <Upload className="h-5 w-5" />
            Upload Your Prescription Now
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
