import { motion } from "framer-motion";
import { Award, Calendar, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    id: 1,
    title: "NAVTTC MERN Stack Development Certification",
    issuer: "National Vocational & Technical Training Commission, Government of Pakistan",
    date: "2026",
    link: "#",
    logo: "GP"
  },
  {
    id: 2,
    title: "Pearson 302 — JavaScript Certified",
    issuer: "Pearson  •  Score: 913",
    date: "2026",
    link: "/portfolio/public/pearson.pdf",
    logo: "JS"
  },
  {
    id: 3,
    title: "Digital Marketing",
    issuer: "DigiSkills Pakistan",
    date: "2025",
    link: "portfolio/public/digital-marketing.pdf",
    logo: "DM"
  },
  {
    id: 4,
    title: "Freelancing",
    issuer: "DigiSkills Pakistan",
    date: "2025",
    link: "portfolio/public/freelancing.pdf",
    logo: "FL"
  }
];

export default function Certifications() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-6 container mx-auto max-w-5xl">
      <div className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Professional <span className="text-gradient">Certifications</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-primary rounded-full mx-auto"
        />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {certifications.map((cert) => (
          <motion.div key={cert.id} variants={itemVariants}>
            <Card className="h-full glass-panel border-primary/20 hover:border-primary transition-all duration-300 group overflow-hidden relative">
              <div className="absolute -right-12 -top-12 w-32 h-32 bg-primary/10 rounded-full blur-[30px] group-hover:bg-primary/30 transition-colors" />
              
              <CardContent className="p-8 flex flex-col h-full relative z-10">
                <div className="w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center text-xl font-black text-foreground mb-6 shadow-sm">
                  {cert.logo}
                </div>
                
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                
                <div className="flex items-center text-muted-foreground mb-1 text-sm">
                  <Award className="w-4 h-4 mr-2" />
                  {cert.issuer}
                </div>
                
                <div className="flex items-center text-muted-foreground mb-8 text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  {cert.date}
                </div>
                
                <div className="mt-auto">
                  <Button variant="outline" className="w-full gap-2 glass-panel group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all" asChild>
                    <a href={cert.link} target="_blank" rel="noreferrer">
                      Verify Credential <ExternalLink size={14} />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}