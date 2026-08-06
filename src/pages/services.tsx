import { motion } from "framer-motion";
import { Server, Layout, Database, Blocks, Smartphone, Gauge, GitBranch, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "MERN Stack Development",
    description: "End-to-end web application development using MongoDB, Express.js, React, and Node.js — from database schema to deployed UI.",
    icon: <Blocks className="w-10 h-10 mb-4 text-primary" />
  },
  {
    title: "Frontend Development",
    description: "Building responsive, accessible, theme-aware user interfaces with React, TypeScript, and Tailwind CSS.",
    icon: <Layout className="w-10 h-10 mb-4 text-accent" />
  },
  {
    title: "Backend Development",
    description: "Creating robust server-side logic, RESTful APIs, and secure architectures with Node.js and Express.",
    icon: <Server className="w-10 h-10 mb-4 text-blue-500" />
  },
  {
    title: "Authentication & Security",
    description: "Implementing JWT-based auth, Google OAuth 2.0 login, role-based access control, and data integrity checks.",
    icon: <GitBranch className="w-10 h-10 mb-4 text-green-500" />
  },
  {
    title: "Database Design",
    description: "Structuring scalable NoSQL schemas and optimizing queries using MongoDB, Mongoose, and MongoDB Atlas.",
    icon: <Database className="w-10 h-10 mb-4 text-orange-500" />
  },
  {
    title: "AI Integration",
    description: "Connecting applications to AI providers like Google Gemini and OpenRouter, including fallback routing for reliability.",
    icon: <Layers className="w-10 h-10 mb-4 text-purple-500" />
  },
  {
    title: "3D & Interactive UI",
    description: "Adding interactive, animated experiences to the web using Three.js and React Three Fiber.",
    icon: <Smartphone className="w-10 h-10 mb-4 text-pink-500" />
  },
  {
    title: "Deployment & DevOps",
    description: "Shipping production apps with Vercel and Railway, including environment configuration and CI pipelines.",
    icon: <Gauge className="w-10 h-10 mb-4 text-yellow-500" />
  }
];

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-6 container mx-auto">
      <div className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          My <span className="text-gradient">Services</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-primary rounded-full mb-6"
        />
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-muted-foreground text-lg max-w-2xl"
        >
          I offer a comprehensive suite of development services to bring your digital product vision to life.
        </motion.p>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {services.map((service, index) => (
          <motion.div key={index} variants={itemVariants} className="h-full">
            <Card className="h-full glass-panel border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[40px] group-hover:bg-primary/20 transition-colors" />
              <CardContent className="p-6 relative z-10">
                <div className="transform group-hover:scale-110 transition-transform duration-300 origin-left">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}