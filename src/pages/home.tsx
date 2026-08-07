import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";


const roles = [
  "MERN Stack Developer",
  "React Developer",
  "Full Stack Engineer",
  "Problem Solver"
];

export default function Home() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    const currentRole = roles[currentRoleIndex];
    
    if (isDeleting) {
      if (displayText.length === 0) {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length - 1));
        }, 50);
      }
    } else {
      if (displayText.length === currentRole.length) {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      } else {
        timeout = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1));
        }, 100);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRoleIndex]);

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background elements */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background to-background z-0 pointer-events-none" />
      
      {/* 3D Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 perspective-1000">
        <motion.div 
          animate={{ 
            rotateX: [0, 360], 
            rotateY: [0, 360],
            y: [0, -50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary/20 rounded-lg preserve-3d glass-panel"
        />
        <motion.div 
          animate={{ 
            rotateZ: [0, 360], 
            y: [0, 50, 0],
            x: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/3 right-1/4 w-24 h-24 border-2 border-accent/20 rounded-full preserve-3d glass-panel"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-primary/30 text-sm font-medium text-primary"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for new opportunities
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4"
          >
            Hi, I'm <span className="text-gradient">Seerat Shahid</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-2xl md:text-3xl lg:text-4xl font-medium text-muted-foreground mb-6 h-[40px] md:h-[48px]"
          >
            <span className="typing-cursor">{displayText}</span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground/80 max-w-2xl mb-10"
          >
            Passionate about crafting elegant digital experiences. I build robust, scalable, and pixel-perfect applications from front to back.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/projects" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 rounded-full h-14 px-8 text-base">
                View Projects <ArrowRight size={18} />
              </Button>
            </Link>
             <Button
    asChild
    size="lg"
    variant="outline"
    className="w-full sm:w-auto gap-2 rounded-full h-14 px-8 text-base glass-panel bg-transparent hover:bg-primary/5"
  >
    <a href="/portfolio/public/Seerat_Shahid_CV.pdf" download="/portfolio/public/Seerat_Shahid_CV.pdf">
      <Download size={18} /> Download Resume
    </a>
  </Button>

          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16 flex items-center gap-6"
          >
            <a href="https://github.com/Ubaidullah-Shahid" target="_blank" rel="noreferrer" className="p-3 rounded-full glass-panel hover:bg-primary/10 hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/seerat-shahid-ba8b4841b/" target="_blank" rel="noreferrer" className="p-3 rounded-full glass-panel hover:bg-primary/10 hover:text-primary transition-colors hover:scale-110 transform duration-200">
              <Linkedin size={24} />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=seeratshahid40@gmail.com" target="_blank" rel="noreferrer" className="p-3 rounded-full glass-panel hover:bg-primary/10 hover:text-primary transition-colors hover:scale-110 transform duration-200">
  <Mail size={24} />
</a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}