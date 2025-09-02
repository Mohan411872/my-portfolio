import { Card } from "@/components/ui/card";
import { Award, Star, Trophy, BookOpen } from "lucide-react";

const AchievementsSection = () => {
  const achievements = [
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Nxtwave Full-Stack Certification",
      description: "Comprehensive certification covering modern web development technologies including React, Node.js, and Python.",
      category: "Professional"
    },
    {
      icon: <Trophy className="h-8 w-8 text-accent" />,
      title: "Academic Excellence - Intermediate",
      description: "Achieved outstanding performance with 92.7% in Intermediate studies, demonstrating strong analytical and problem-solving skills.",
      category: "Academic"
    },
    {
      icon: <Star className="h-8 w-8 text-yellow-500" />,
      title: "SSC Top Performer",
      description: "Secured exceptional 98.5% in SSC examinations, showcasing dedication to excellence and strong foundational knowledge.",
      category: "Academic"
    },
    {
      icon: <BookOpen className="h-8 w-8 text-green-500" />,
      title: "Full-Stack Development Projects",
      description: "Successfully completed multiple real-world projects including search applications, task management, and interactive tools.",
      category: "Projects"
    }
  ];

  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-yellow-600 via-orange-600 to-red-600 bg-clip-text text-transparent mb-4">🏆 Achievements & Certifications</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
            Milestones that reflect my commitment to excellence and continuous learning 🌟
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <Card key={achievement.title} className="card-gradient p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    {achievement.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium mr-3">
                      {achievement.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">3+</div>
            <div className="text-muted-foreground">Projects Completed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-accent mb-2">10+</div>
            <div className="text-muted-foreground">Technologies Learned</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-green-500 mb-2">95%+</div>
            <div className="text-muted-foreground">Academic Average</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-yellow-500 mb-2">1</div>
            <div className="text-muted-foreground">Professional Certification</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;