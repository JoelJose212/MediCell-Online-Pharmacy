import { Award, Users, Star, Package } from "lucide-react";

const TrustSection = () => {
  const stats = [
    { icon: Users, value: "50,000+", label: "Happy Customers" },
    { icon: Package, value: "100,000+", label: "Orders Delivered" },
    { icon: Star, value: "4.9/5", label: "Customer Rating" },
    { icon: Award, value: "10+", label: "Years Experience" },
  ];

  return (
    <section className="py-16 hero-gradient">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center text-primary-foreground animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-foreground/10 mb-4">
                <stat.icon className="h-7 w-7" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1">
                {stat.value}
              </div>
              <div className="text-primary-foreground/80 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
