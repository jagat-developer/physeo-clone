import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, RotateCw, CheckCircle, Stethoscope, HelpCircle, Eye, CalendarCheck, Shield } from "lucide-react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <Layout>
      <Helmet>
        <title>{service.title} | Apex Rehab Mississauga</title>
        <meta name="description" content={`${service.shortDesc} Expert physiotherapy and rehabilitation services in Mississauga, Ontario.`} />
      </Helmet>
      <PageHeader
        title={service.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: service.title },
        ]}
      />

      {/* About & Benefits */}
      <section className="py-20">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <img src={service.image} alt={service.title} className="w-full h-80 object-cover rounded-2xl mb-6" />
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  {service.duration}
                </span>
                <span className="flex items-center gap-2">
                  <RotateCw className="w-4 h-4 text-primary" />
                  {service.frequency}
                </span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-4">
                About This <span className="text-primary">Service</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{service.longDesc}</p>

              <div className="mb-6">
                <h4 className="font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" /> Key Benefits
                </h4>
                <ul className="space-y-2">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild size="lg">
                <Link to="/book-appointment">
                  Book an Appointment <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 section-alt">
        <div className="container max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-heading font-bold text-2xl text-foreground mb-6 flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" /> What to Expect
            </h3>
            <div className="bg-card border border-border rounded-2xl p-8">
              <p className="text-muted-foreground leading-relaxed text-base">{service.whatToExpect}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Conditions & Process */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h3 className="font-heading font-bold text-xl text-foreground mb-5 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-primary" /> Conditions We Treat
              </h3>
              <ul className="space-y-3">
                {service.conditions.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <h3 className="font-heading font-bold text-xl text-foreground mb-5">Treatment Process</h3>
              <div className="space-y-4">
                {service.process.map((step, i) => (
                  <div key={step} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-muted-foreground pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 section-alt">
        <div className="container max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="font-heading font-bold text-2xl text-foreground mb-8 text-center flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" /> Frequently Asked Questions
            </h3>
            <Accordion type="single" collapsible className="space-y-3">
              {service.faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30">
                  <AccordionTrigger className="font-heading font-semibold text-foreground text-left hover:no-underline py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-apex-dark rounded-2xl p-10 md:p-14 text-center"
          >
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-4">
              Ready to Start Your <span className="text-primary">Recovery</span>?
            </h3>
            <p className="text-white/70 max-w-lg mx-auto mb-8">
              Our {service.title.toLowerCase()} team is ready to help you get back to living pain-free. Book your first appointment today.
            </p>
            <Button asChild size="lg" className="rounded-full px-10 font-semibold">
              <Link to="/book-appointment">
                Book Appointment <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-white/50">
              <span className="flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-primary" />
                Same-Day Appointments
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-primary" />
                Direct Insurance Billing
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Services */}
      {otherServices.length > 0 && (
        <section className="py-16 section-alt">
          <div className="container">
            <h3 className="font-heading font-bold text-2xl text-foreground text-center mb-10">
              Other <span className="text-primary">Services</span>
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
                >
                  <div className="h-44 overflow-hidden">
                    <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading font-semibold text-foreground mb-1">{s.title}</h4>
                    <p className="text-muted-foreground text-sm line-clamp-2">{s.shortDesc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ServiceDetail;
