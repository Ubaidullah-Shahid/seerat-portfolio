import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Search } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const projects = [
  {
    id: 1,
    title: "Savora — Restaurant Management System",
    category: "Full Stack",
    description: "A full-stack restaurant management system with Google OAuth 2.0 login, built with React, TypeScript, and TanStack Router on the frontend and Node.js, Express, and MongoDB on the backend. Deployed with a separate frontend/backend architecture on Vercel and Railway.",
    video: "/portfolio/public/savora.mp4",
    poster: "portfolio/public/savora.png",
    tags: ["React", "TypeScript", "TanStack Router", "Node.js", "Express", "MongoDB", "Google OAuth 2.0"],
    repos: [
      { label: "Frontend", url: "https://github.com/Ubaidullah-Shahid/savora-frontend" },
      { label: "Backend", url: "https://github.com/Ubaidullah-Shahid/savora-backend" }
    ]
  },
  {
    id: 2,
    title: "AI Resume Builder",
    category: "Full Stack",
    description: "A full-stack resume builder application with AI-assisted scoring and rewrite features, built with React, TypeScript, and Vite on the frontend and Node.js, Express, and MongoDB on the backend.",
    video: "/portfolio/public/resume-builder.mp4",
    poster: "/portfolio/public/resume-builder.png",
    tags: ["React", "TypeScript", "Vite", "Node.js", "Express", "MongoDB"],
    repos: [
      { label: "GitHub", url: "https://github.com/Ubaidullah-Shahid/resume-builder" }
    ]
  }
];

const categories = ["All", "Full Stack", "Frontend", "Backend"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === "All" || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) || 
                          project.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-24 pb-20 px-4 md:px-6 container mx-auto">
      <div className="mb-12">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-1 bg-primary rounded-full mb-8"
        />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat 
                    ? "bg-primary text-primary-foreground shadow-md" 
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search projects..." 
              className="pl-9 bg-card/50 glass-panel"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </motion.div>
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group perspective-1000"
            >
              <Card className="h-full overflow-hidden glass-panel border-border/50 hover:border-primary/50 transition-all duration-500 preserve-3d shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2">
                <div className="relative h-56 overflow-hidden bg-black">
                  <video
                    src={project.video}
                    poster={project.poster}
                    controls
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 z-20 pointer-events-none">
                    <Badge className="bg-background/80 backdrop-blur-md text-foreground hover:bg-background/90">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="bg-secondary/50 font-normal">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="px-6 pb-6 pt-0 flex gap-4 mt-auto">
                  {project.repos.map((repo) => (
                    <Button key={repo.url} variant="outline" className="flex-1 gap-2 glass-panel" asChild>
                      <a href={repo.url} target="_blank" rel="noreferrer">
                        <Github size={16} /> {repo.label}
                      </a>
                    </Button>
                  ))}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="col-span-full py-20 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-medium mb-2">No projects found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}