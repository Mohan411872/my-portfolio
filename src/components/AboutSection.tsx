import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Linkedin, Github, Mail, GraduationCap, Briefcase } from "lucide-react";
import profileImg from "@/assets/IMG_8080.jpg"; // ✅ Import your profile image

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 colorful-section relative"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate full-stack developer with a strong foundation in modern
            web technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={profileImg}
                alt="Mohan Rao Profile"
                className="w-80 h-80 rounded-full object-cover shadow-2xl border-4 border-white"
              />
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl animate-bounce">
                ✨
              </div>
            </div>
          </div>

          {/* Bio Content */}
          <div className="space-y-6">
            <Card className="card-gradient p-6 border-l-4 border-l-green-500">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-3">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold">🎓 Education</h3>
              </div>
              <p className="text-muted-foreground">
                Currently pursuing B.Tech in Information Technology at ANITS,
                Visakhapatnam. Achieved outstanding academic performance with{" "}
                <span className="text-green-600 font-bold">92.7%</span> in
                Intermediate and{" "}
                <span className="text-blue-600 font-bold">98.5%</span> in SSC.
              </p>
            </Card>

            <Card className="card-gradient p-6 border-l-4 border-l-purple-500">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mr-3">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold">💼 Career Focus</h3>
              </div>
              <p className="text-muted-foreground">
                Dedicated to creating robust, scalable web applications using
                cutting-edge technologies. Certified Full-Stack Developer from{" "}
                <span className="text-purple-600 font-bold">Nxtwave</span> with
                hands-on experience in React, Node.js, and Python.
              </p>
            </Card>

            {/* Social Links */}
            <div className="flex flex-wrap gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  window.open("https://linkedin.com/in/boddumohanrao", "_blank")
                }
                className="flex items-center gap-2"
              >
                <Linkedin className="h-5 w-5" />
                LinkedIn
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  window.open("https://github.com/Mohan411872", "_blank")
                }
                className="flex items-center gap-2"
              >
                <Github className="h-5 w-5" />
                GitHub
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  window.open("mailto:boddumohanrao.23.it@anits.edu.in", "_blank")
                }
                className="flex items-center gap-2"
              >
                <Mail className="h-5 w-5" />
                Email
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
