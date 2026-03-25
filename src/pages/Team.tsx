import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { teamMembers } from "@/data/team";

const Team = () => (
  <Layout>
    <Helmet>
      <title>Our Team | Expert Therapists at Apex Rehab Mississauga</title>
      <meta name="description" content="Meet our team of expert physiotherapists, chiropractors, massage therapists, and healthcare professionals at Apex Rehab in Mississauga, Ontario." />
    </Helmet>
    <PageHeader title="Our Team" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Our Team" }]} />

    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Professionals</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
            Meet the Experts Behind <span className="text-primary">Your Care</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            At Apex Rehab, our team of experienced healthcare professionals is dedicated to your recovery and wellness. Each member brings specialized expertise and a genuine commitment to helping you feel your best.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.shortSummary}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {member.specialties.slice(0, 3).map((s) => (
                    <span key={s} className="px-2.5 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {s}
                    </span>
                  ))}
                  {member.specialties.length > 3 && (
                    <span className="px-2.5 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                      +{member.specialties.length - 3} more
                    </span>
                  )}
                </div>
                <Button size="sm" className="rounded-full" asChild>
                  <Link to={`/team/${member.slug}`}>View Profile</Link>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Team;
