import { Button } from "@/components/ui/button";
import { Linkedin, Github, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="hero-gradient py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          {/* Name and Title */}
          <h3 className="text-2xl font-bold text-white mb-2">Mohan Rao Boddu</h3>
          <p className="text-blue-100 mb-8">Full-Stack Developer | Building the future, one line of code at a time</p>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-8">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.open('https://linkedin.com/in/boddumohanrao', '_blank')}
              className="text-white hover:bg-white/20"
            >
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.open('https://github.com/Mohan411872', '_blank')}
              className="text-white hover:bg-white/20"
            >
              <Github className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.open('mailto:boddumohanrao.23.it@anits.edu.in', '_blank')}
              className="text-white hover:bg-white/20"
            >
              <Mail className="h-5 w-5" />
            </Button>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-blue-100">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#achievements" className="hover:text-white transition-colors">Achievements</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/20 pt-8">
            <p className="text-blue-100 flex items-center justify-center gap-2">
              © 2025 Mohan Rao Boddu. Made with <Heart className="h-4 w-4 text-red-400" /> and lots of code
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;