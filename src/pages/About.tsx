import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Heart, Shield, Users, Award, Target, Eye, Clock, Truck, Pill, HeartPulse, CheckCircle } from "lucide-react";
import aboutTeam from "@/assets/about-team.jpg";
import aboutPharmacy from "@/assets/about-pharmacy.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Patient First",
      description: "Every decision we make is guided by what's best for our customers' health and well-being.",
    },
    {
      icon: Shield,
      title: "Trust & Integrity",
      description: "We source only genuine, certified medicines from authorized distributors — no compromises.",
    },
    {
      icon: Users,
      title: "Accessibility",
      description: "Healthcare should be available to everyone, everywhere — affordable and just a click away.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "From licensed pharmacists to fast delivery, we hold ourselves to the highest standards.",
    },
  ];

  const milestones = [
    { year: "2016", title: "Founded", description: "MediCare started as a small neighborhood pharmacy in Mumbai." },
    { year: "2018", title: "Went Online", description: "Launched our e-pharmacy platform to serve customers across India." },
    { year: "2020", title: "50K+ Customers", description: "Reached 50,000 happy customers during the pandemic, delivering essentials safely." },
    { year: "2022", title: "Pan-India Delivery", description: "Expanded operations to deliver medicines to 500+ cities nationwide." },
    { year: "2024", title: "1 Lakh Orders", description: "Crossed 100,000 successful deliveries with a 4.9-star customer rating." },
    { year: "2026", title: "AI Health Support", description: "Introduced 24/7 AI-powered pharmacist support for instant health guidance." },
  ];

  const team = [
    { name: "Dr. Rajesh Sharma", role: "Founder & CEO", description: "20+ years in pharmaceutical industry" },
    { name: "Dr. Priya Patel", role: "Chief Pharmacist", description: "Licensed pharmacist & healthcare advocate" },
    { name: "Ankit Verma", role: "Head of Operations", description: "Supply chain & logistics expert" },
    { name: "Dr. Meera Iyer", role: "Medical Advisor", description: "MBBS, MD — Clinical pharmacology" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative py-20 hero-gradient overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center text-primary-foreground">
              <span className="inline-block px-4 py-1.5 bg-primary-foreground/15 rounded-full text-sm font-semibold mb-6 tracking-wider uppercase">
                About MediCare
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Your Trusted Partner in Healthcare
              </h1>
              <p className="text-lg md:text-xl text-primary-foreground/85 leading-relaxed">
                Since 2016, we've been on a mission to make quality healthcare accessible, affordable, 
                and convenient for every Indian household.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Story</span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                  From a Small Pharmacy to India's Trusted E-Pharmacy
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    MediCare was founded in 2016 by Dr. Rajesh Sharma with a simple belief — everyone deserves 
                    access to genuine, affordable medicines without the hassle of long queues or unreliable sources.
                  </p>
                  <p>
                    What started as a neighborhood pharmacy in Mumbai has grown into a trusted online healthcare 
                    platform serving over 50,000 customers across 500+ cities in India. Our team of licensed 
                    pharmacists verifies every prescription and ensures that only certified medicines reach your doorstep.
                  </p>
                  <p>
                    Today, MediCare offers prescription medicines, OTC products, health supplements, personal care 
                    items, and medical devices — all delivered within 24-48 hours with free shipping on orders above ₹400.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src={aboutPharmacy}
                  alt="MediCare pharmacy interior"
                  className="rounded-2xl shadow-lg w-full object-cover h-[400px]"
                />
                <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-lg border border-border hidden md:block">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-lg">10+ Years</p>
                      <p className="text-sm text-muted-foreground">of Trusted Service</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-card p-8 md:p-10 rounded-2xl border border-border card-elevated">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To make quality healthcare accessible and affordable for every Indian by leveraging technology, 
                  ensuring genuine medicines, and providing round-the-clock pharmacist support — all delivered 
                  right to your doorstep.
                </p>
              </div>
              <div className="bg-card p-8 md:p-10 rounded-2xl border border-border card-elevated">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become India's most trusted healthcare partner — a platform where every family can access 
                  genuine medicines, expert health guidance, and preventive care products seamlessly and affordably.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Values</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                What We Stand For
              </h2>
              <p className="text-muted-foreground text-lg">
                These core principles guide everything we do at MediCare.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="text-center bg-card p-8 rounded-2xl border border-border card-elevated animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Journey</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                Milestones That Define Us
              </h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-0">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className="relative flex gap-6 pb-10 last:pb-0 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline line */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm shrink-0">
                      {milestone.year.slice(2)}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    )}
                  </div>
                  <div className="bg-card p-5 rounded-xl border border-border flex-1 card-elevated">
                    <p className="text-xs text-primary font-semibold mb-1">{milestone.year}</p>
                    <h4 className="font-bold text-foreground mb-1">{milestone.title}</h4>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Team</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                The People Behind MediCare
              </h2>
              <p className="text-muted-foreground text-lg">
                A dedicated team of healthcare professionals committed to your well-being.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {team.map((member, index) => (
                <div
                  key={member.name}
                  className="bg-card p-6 rounded-2xl border border-border card-elevated text-center animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">
                      {member.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{member.name}</h4>
                  <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-xs text-muted-foreground">{member.description}</p>
                </div>
              ))}
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={aboutTeam}
                alt="MediCare team"
                className="w-full h-[300px] md:h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent flex items-end">
                <div className="p-8 text-primary-foreground">
                  <h3 className="text-2xl font-bold mb-2">Join Our Growing Team</h3>
                  <p className="text-primary-foreground/80">
                    We're always looking for passionate people to join our mission of making healthcare accessible.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us - Quick Stats */}
        <section className="py-16 hero-gradient">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
              {[
                { icon: Pill, stat: "10,000+", label: "Medicines Available" },
                { icon: Truck, stat: "500+", label: "Cities Served" },
                { icon: Clock, stat: "24/7", label: "Pharmacist Support" },
                { icon: CheckCircle, stat: "100%", label: "Genuine Products" },
              ].map((item, i) => (
                <div key={item.label} className="animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-foreground/10 mb-4">
                    <item.icon className="h-7 w-7" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1">{item.stat}</div>
                  <div className="text-primary-foreground/80 font-medium text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Certifications</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                Licensed & Certified
              </h2>
              <p className="text-muted-foreground text-lg">
                We comply with all regulatory standards to ensure your safety.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { title: "Drug License", desc: "Registered under Drugs & Cosmetics Act" },
                { title: "GST Registered", desc: "Fully compliant with GST regulations" },
                { title: "ISO 9001:2015", desc: "Certified quality management system" },
              ].map((cert) => (
                <div key={cert.title} className="bg-card p-6 rounded-2xl border border-border card-elevated text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-bold text-foreground mb-1">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">{cert.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
