import { useState } from "react";
import { ExternalLink, Github, Shield, Bot, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projectsData = [
    {
      title: "Web Security System",
      description: "A comprehensive web security system built with modern technologies to protect against common vulnerabilities.",
      technologies: ["HTML", "CSS", "JavaScript", "Cyber Security Tools"],
      icon: Shield,
      color: "from-red-500 to-red-600",
    },
    {
      title: "AI-Powered Chatbot",
      description: "An intelligent chatbot powered by ChatGPT API with natural language processing capabilities.",
      technologies: ["HTML", "CSS", "JavaScript", "ChatGPT API"],
      icon: Bot,
      color: "from-blue-500 to-blue-600",
    },
    {
      title: "Data Analytics Dashboard",
      description: "Interactive dashboard for data visualization and analytics using Power BI and web technologies.",
      technologies: ["Power BI", "HTML", "CSS"],
      icon: BarChart3,
      color: "from-green-500 to-green-600",
    },
  ];

  const handleProjectView = (title: string) => {
    console.log(`View project: ${title}`);
  };

  const handleGitHubView = (title: string) => {
    console.log(`View GitHub for: ${title}`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    if (hoveredProject !== index) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    setHoveredProject(null);
  };

  return (
    <section id="projects" className="py-20 bg-cyber-dark dark:bg-cyber-dark">
      <div className="container mx-auto px-6">
        <div className="fade-in-section opacity-0 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Featured <span className="text-cyber-blue">Projects</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div
                  key={project.title}
                  className="project-card bg-cyber-card p-6 rounded-2xl border border-cyber-blue/20 hover:border-cyber-blue/40 transition-all duration-300 cursor-pointer"
                  onMouseMove={(e) => handleMouseMove(e, index)}
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  {/* Project Preview */}
                  <div className="w-full h-48 bg-gradient-to-br from-cyber-blue/20 to-cyber-blue-dark/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300">
                    <div className={`p-4 bg-gradient-to-r ${project.color} rounded-full`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-cyber-blue">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-cyber-blue/20 text-cyber-blue rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                      <Button
                        onClick={() => handleProjectView(project.title)}
                        className="flex-1 glow-button px-4 py-2 rounded-lg text-sm"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        View Project
                      </Button>
                      <Button
                        onClick={() => handleGitHubView(project.title)}
                        variant="outline"
                        className="px-4 py-2 border border-cyber-blue text-cyber-blue rounded-lg hover:bg-cyber-blue hover:text-black transition-all duration-300"
                      >
                        <Github className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <p className="text-gray-300 mb-6">
              Interested in seeing more of my work?
            </p>
            <Button
              onClick={() => console.log("View all projects")}
              variant="outline"
              className="border-2 border-cyber-blue text-cyber-blue px-8 py-3 rounded-full hover:bg-cyber-blue hover:text-black transition-all duration-300"
            >
              View All Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
