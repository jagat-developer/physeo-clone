import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/layout/PageHeader";
import { motion } from "framer-motion";
import therapyHand from "@/assets/therapy-hand.jpg";
import therapyShoulder from "@/assets/therapy-shoulder.jpg";
import therapyNeck from "@/assets/therapy-neck.jpg";
import recoveryCenter from "@/assets/recovery-center.jpg";

const posts = [
  { slug: "benefits-of-physiotherapy", title: "5 Benefits of Regular Physiotherapy", excerpt: "Discover how consistent physiotherapy sessions can transform your health and prevent future injuries.", image: therapyHand, date: "Mar 10, 2026", author: "Dr. James Mitchell" },
  { slug: "shoulder-pain-guide", title: "Understanding Shoulder Pain: A Complete Guide", excerpt: "Learn about the common causes of shoulder pain and the most effective treatment approaches.", image: therapyShoulder, date: "Mar 5, 2026", author: "Dr. Sarah Williams" },
  { slug: "post-surgery-recovery", title: "Post-Surgery Recovery: What to Expect", excerpt: "A comprehensive guide to rehabilitation after surgery, including timelines and tips for faster recovery.", image: recoveryCenter, date: "Feb 28, 2026", author: "Dr. Emily Carter" },
  { slug: "neck-exercises", title: "Top 10 Neck Exercises for Office Workers", excerpt: "Simple yet effective exercises you can do at your desk to prevent neck pain and improve posture.", image: therapyNeck, date: "Feb 20, 2026", author: "Dr. Michael Brown" },
];

const Blog = () => (
  <Layout>
    <Helmet>
      <title>Health Blog | Physiotherapy Tips & Rehab Articles</title>
      <meta name="description" content="Read expert articles on physiotherapy, injury recovery, wellness tips, and rehabilitation advice from Apex Rehab's team of healthcare professionals." />
    </Helmet>
    <PageHeader title="Our Blog" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]} />

    <section className="py-20">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
            >
              <div className="relative h-52 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.author}</span>
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Blog;
