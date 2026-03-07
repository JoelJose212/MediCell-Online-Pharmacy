import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Upload, Truck, Shield, Clock } from "lucide-react";
import pharmacistImage from "@/assets/pharmacist.jpg";
import PrescriptionUploadModal, { UploadedPrescription } from "./PrescriptionUploadModal";

const Hero = () => {
  const navigate = useNavigate();
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedPrescription, setUploadedPrescription] = useState<UploadedPrescription | null>(null);

  const handleUploadComplete = (data: UploadedPrescription) => {
    setUploadedPrescription(data);
    console.log("Prescription uploaded:", data);
  };

  const handleConfirmPrescription = (medicines: string[]) => {
    setIsUploadModalOpen(false);
    // Navigate to medicines page with all extracted medicine names
    navigate("/medicines", { state: { prescriptionMedicines: medicines } });
  };
  const trustBadges = [{
    icon: Truck,
    text: "Free Delivery"
  }, {
    icon: Shield,
    text: "100% Secure"
  }, {
    icon: Clock,
    text: "24/7 Support"
  }];
  return <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient opacity-5" />
      
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full text-secondary-foreground text-sm font-medium">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse-soft" />
              Trusted by 50,000+ customers
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Your Health,{" "}
              <span className="text-gradient">Delivered</span>{" "}
              to Your Door
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Simply upload your prescription and we'll deliver your medicines right to your doorstep. Quick, easy, and secure.
            </p>

            {/* Upload Prescription CTA */}
            <div className="bg-card p-6 rounded-2xl border border-border card-elevated max-w-md">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Upload className="h-7 w-7 text-primary" />
                </div>
                <div className="space-y-3 flex-1">
                  <h3 className="font-semibold text-foreground text-lg">
                    Upload Your Prescription
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Take a photo or upload your prescription file. We'll handle the rest.
                  </p>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    onClick={() => setIsUploadModalOpen(true)}
                  >
                    <Upload className="h-5 w-5" />
                    Upload Prescription
                  </Button>
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 pt-4">
              {trustBadges.map(badge => <div key={badge.text} className="flex items-center gap-2 text-muted-foreground">
                  <badge.icon className="h-5 w-5 text-primary" />
                  <span className="font-medium">{badge.text}</span>
                </div>)}
            </div>
          </div>

          {/* Image */}
          <div className="relative lg:pl-8 animate-fade-up" style={{
          animationDelay: "0.2s"
        }}>
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
              
              {/* Main image */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <img alt="Friendly pharmacist ready to help" className="w-full h-auto object-cover border-none" src="/lovable-uploads/ae77be77-f0b9-4605-9645-957fa763ce43.png" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-card p-4 rounded-2xl shadow-xl border border-border animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                    <Shield className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Licensed</p>
                    <p className="text-sm text-muted-foreground">Certified Pharmacy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PrescriptionUploadModal
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
        onUploadComplete={handleUploadComplete}
        onConfirm={handleConfirmPrescription}
      />
    </section>;
};
export default Hero;