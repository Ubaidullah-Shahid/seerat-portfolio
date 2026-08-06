import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { label: "CGPA (Mathematics)", value: "3.9" },
  { label: "Full-Stack Projects", value: "4" },
  { label: "Certifications", value: "2" },
  { label: "Core Technologies", value: "10+" }
];

const skills = [
  {
    category: "Frontend",
    icon: <Code2 className="w-6 h-6 mb-2 text-primary" />,
    items: ["React.js", "TypeScript", "JavaScript (ES6+)", "TanStack Router", "Three.js / React Three Fiber", "Tailwind CSS"]
  },
  {
    category: "Backend",
    icon: <Server className="w-6 h-6 mb-2 text-accent" />,
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "Role-Based Access Control"]
  },
  {
    category: "Database",
    icon: <Database className="w-6 h-6 mb-2 text-green-500" />,
    items: ["MongoDB", "Mongoose ODM", "MongoDB Atlas"]
  },
  {
    category: "AI & Tools",
    icon: <Wrench className="w-6 h-6 mb-2 text-orange-500" />,
    items: ["Gemini API", "OpenRouter API", "OAuth 2.0", "Git & GitHub", "Vercel", "Railway"]
  }
];

export default function About() {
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
          About <span className="text-gradient">Me</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-primary rounded-full"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            I'm a final-year <strong className="text-foreground">Mathematics student at UET Lahore</strong> (CGPA 3.9) who found my way into web development through a NAVTTC government-certified MERN stack training program and an international JavaScript certification. The analytical thinking from algorithms, software architecture, and information security coursework carries directly into how I approach building software.
          </p>
          <p>
            I build full-stack applications with <strong className="text-foreground">React, Node.js, Express, and MongoDB</strong> — including an AI-powered platform that generates working websites from natural-language prompts using dual AI providers with automatic fallback, and a restaurant management system with Google OAuth authentication. Along the way I've debugged real production issues: hydration mismatches, token errors, database integrity checksums — the kind of problems that don't show up in tutorials.
          </p>
          <p>
            I'm looking for a MERN Stack Developer role in Lahore where I can bring that same combination of mathematical rigor and hands-on engineering to production-grade applications, and keep learning from developers more experienced than me.
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="glass-panel border-primary/20 h-full flex flex-col justify-center p-6 text-center hover:bg-primary/5 transition-colors group">
                <CardContent className="p-0">
                  <h3 className="text-4xl md:text-5xl font-black text-foreground mb-2 group-hover:text-primary transition-colors">{stat.value}</h3>
                  <p className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-8"
        >
          Technical Arsenal
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skills.map((skillGroup, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full glass-panel hover:-translate-y-2 transition-transform duration-300">
                <CardContent className="p-6">
                  {skillGroup.icon}
                  <h3 className="text-xl font-bold mb-4">{skillGroup.category}</h3>
                  <ul className="space-y-2">
                    {skillGroup.items.map((item, i) => (
                      <li key={i} className="flex items-center text-muted-foreground">
                        <ChevronRight className="w-4 h-4 mr-2 text-primary/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}