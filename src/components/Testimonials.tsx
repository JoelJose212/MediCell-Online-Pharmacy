import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarMichael from "@/assets/avatar-michael.jpg";
import avatarEmily from "@/assets/avatar-emily.jpg";
import avatarDavid from "@/assets/avatar-david.jpg";
import avatarLisa from "@/assets/avatar-lisa.jpg";
import avatarJames from "@/assets/avatar-james.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      quote:
        "I've been using this pharmacy for over a year now. The prescription upload feature is so convenient, and my medicines always arrive on time. Highly recommended!",
      name: "Sarah Johnson",
      designation: "Regular Customer",
      src: avatarSarah,
    },
    {
      quote:
        "As someone with chronic conditions, I rely on timely medication delivery. This service has never let me down. The pharmacist support team is incredibly helpful.",
      name: "Michael Chen",
      designation: "Verified Buyer",
      src: avatarMichael,
    },
    {
      quote:
        "I recommend this pharmacy to all my patients. The quality of medicines is guaranteed, and their customer service is exceptional. A truly trustworthy service.",
      name: "Emily Rodriguez",
      designation: "Healthcare Professional",
      src: avatarEmily,
    },
    {
      quote:
        "Fast delivery and genuine medicines. The app makes it super easy to reorder my monthly prescriptions. Great experience overall!",
      name: "David Thompson",
      designation: "Regular Customer",
      src: avatarDavid,
    },
    {
      quote:
        "The 24/7 pharmacist support saved me during an emergency. They answered all my questions and ensured I got the right medication quickly.",
      name: "Lisa Patel",
      designation: "Verified Buyer",
      src: avatarLisa,
    },
    {
      quote:
        "Switching to this online pharmacy was the best decision. No more long queues at the store, and the prices are very competitive.",
      name: "James Wilson",
      designation: "Regular Customer",
      src: avatarJames,
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-4">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground text-lg">
            Thousands of satisfied customers trust us with their healthcare needs.
          </p>
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay />
      </div>
    </section>
  );
};

export default Testimonials;
