import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import wikipediaImage from "@/assets/wikipedia-app.jpg";
import todosImage from "@/assets/todos-app.jpg";
import typingImage from "@/assets/typing-app.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Wikipedia Search App",
      description: "A dynamic search application that fetches and displays Wikipedia articles with real-time search functionality and responsive design.",
      demoUrl: "https://mohanraowikiapp.ccbp.tech",
      technologies: ["HTML", "CSS", "JavaScript", "REST API"],
      icon: "🔍",
      image: wikipediaImage
    },
    {
      title: "Todos Application",
      description: "A comprehensive task management application with CRUD operations, local storage, and intuitive user interface for productivity.",
      demoUrl: "https://mohanraotodoapp.ccbp.tech", 
      technologies: ["React.js", "JavaScript", "CSS", "Local Storage"],
      icon: "✅",
      image: todosImage
    },
    {
      title: "Typing Speed Test",
      description: "An interactive typing speed test application that measures WPM, accuracy, and provides real-time feedback to improve typing skills.",
      demoUrl: "https://mohantypeapp.ccbp.tech",
      technologies: ["JavaScript", "HTML", "CSS", "Timer Functions"],
      icon: "⌨️",
      image: typingImage
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">🚀 Featured Projects</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
            Showcasing my journey in web development through practical applications ✨
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={project.title} className="card-gradient overflow-hidden group transform hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-gradient-to-r hover:border-purple-500">
              {/* Project Image */}
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 right-4 text-3xl bg-white/90 rounded-full w-12 h-12 flex items-center justify-center shadow-lg">
                  {project.icon}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button 
                    size="sm" 
                    onClick={() => window.open(project.demoUrl, '_blank')}
                    className="flex-1"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open('https://github.com/Mohan411872', '_blank')}
                  >
                    <Github className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-muted-foreground mb-6">
            Want to see more of my work?
          </p>
          <Button 
            size="lg"
            onClick={() => window.open('https://github.com/Mohan411872', '_blank')}
            className="px-8"
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;