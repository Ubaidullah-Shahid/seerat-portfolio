import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Education() {
  return (
    <div className="pt-24 pb-20 px-4 md:px-6 container mx-auto max-w-4xl">
      <div className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          My <span className="text-gradient">Education</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-primary rounded-full"
        />
      </div>

      <div className="relative border-l border-primary/20 ml-4 md:ml-6 pl-8 md:pl-12 space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          {/* Timeline dot */}
          <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-primary" />
          </div>

          <Card className="glass-panel hover:bg-card/80 transition-colors">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <GraduationCap className="text-primary" />
                    BS Mathematics
                  </h2>
                  <p className="text-lg text-muted-foreground mt-1">University of Engineering and Technology (UET), Lahore</p>
                </div>
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold whitespace-nowrap">
                  2026
                </div>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4" /> Academic Performance
                  </h4>
                  <p className="text-2xl font-black text-foreground">
                    CGPA: <span className="text-primary">3.92</span><span className="text-muted-foreground text-lg">/4.0</span>
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Software Design & Architecture", "Design & Analysis of Algorithms", "Information Security", "Artificial Intelligence"].map((course, i) => (
                      <span key={i} className="px-3 py-1 rounded-md bg-secondary/50 border border-border text-sm">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">Beyond the Classroom</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                    <li>Completed a NAVTTC (Government of Pakistan) MERN Stack Development Certification alongside coursework</li>
                    <li>Earned an International JavaScript Certification</li>
                    <li>Applied algorithms and security coursework directly to building and debugging production-style full-stack projects</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
        
        {/* Decorative timeline end */}
        <div className="absolute -left-[37px] md:-left-[53px] bottom-0 w-3 h-3 rounded-full bg-primary/50" />
      </div>
    </div>
  );
}