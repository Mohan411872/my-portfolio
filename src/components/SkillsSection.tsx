const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      className: "skill-frontend",
      skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React.js"]
    },
    {
      title: "Backend", 
      className: "skill-backend",
      skills: ["Python", "Node.js", "Express"]
    },
    {
      title: "Databases",
      className: "skill-database", 
      skills: ["SQLite", "SQL Server"]
    },
    {
      title: "Other",
      className: "skill-other",
      skills: ["C", "C++", "Power BI", "OOPs"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-pink-50 via-purple-50 to-cyan-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-pink-200/20 via-purple-200/20 to-cyan-200/20 animate-pulse"></div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent mb-4">🛠️ Skills & Technologies</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
            A comprehensive toolkit for building modern web applications ✨
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={category.title} className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-6 flex items-center justify-center gap-2">
                {category.title === "Frontend" && "🎨"}
                {category.title === "Backend" && "⚙️"}
                {category.title === "Databases" && "🗄️"}
                {category.title === "Other" && "🔧"}
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div 
                    key={skill}
                    className={`skill-badge ${category.className} transform hover:scale-105`}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Visual Element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <span className="text-2xl">🚀</span>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Continuously learning and adapting to new technologies to stay at the forefront of web development
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;