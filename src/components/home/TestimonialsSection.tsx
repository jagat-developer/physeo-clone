import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { name: "Sarah Johnson", treatment: "Shoulder Recovery", text: "After months of shoulder pain, the team at Apex Rehab had me feeling better in just a few weeks. Their personalized approach made all the difference.", rating: 5 },
  { name: "Michael Chen", treatment: "Back Pain Relief", text: "I was skeptical at first, but the results speak for themselves. My chronic back pain is finally manageable thanks to their expert care.", rating: 5 },
  { name: "Emily Roberts", treatment: "Sports Injury", text: "As an athlete, getting back on the field was my priority. Apex Rehab helped me recover faster than I ever expected. Truly exceptional service.", rating: 5 },
  { name: "David Thompson", treatment: "Knee Rehabilitation", text: "Post-surgery rehab was daunting, but the therapists at Apex Rehab guided me every step of the way. I'm walking pain-free again!", rating: 5 },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const visible = testimonials.slice(current, current + 2).length < 2 ? [testimonials[current], testimonials[0]] : testimonials.slice(current, current + 2);

  return (
    <section className="py-20 section-alt">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-primary text-sm uppercase tracking-widest font-medium">Testimonials</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
              What Our <span className="text-primary">Patients</span> Say
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrent((p) => (p + 1) % testimonials.length)} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((t, i) => (
            <motion.div
              key={`${current}-${i}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.text}"</p>
              <div>
                <h4 className="font-heading font-semibold text-foreground">{t.name}</h4>
                <p className="text-primary text-sm">{t.treatment}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
