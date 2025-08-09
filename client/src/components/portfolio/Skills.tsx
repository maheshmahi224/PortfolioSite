import { useEffect, useRef, useState } from "react";
import { Code, Shield, Brain, Database } from "lucide-react";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillsData = [
    { name: "HTML", percentage: 95, icon: Code, color: "from-orange-500 to-orange-600" },
    { name: "CSS", percentage: 90, icon: Code, color: "from-blue-500 to-blue-600" },
    { name: "Cyber Security", percentage: 85, icon: Shield, color: "from-cyber-blue to-cyber-blue-dark" },
    { name: "AI Tools", percentage: 88, icon: Brain, color: "from-purple-500 to-purple-600" },
    { name: "JavaScript", percentage: 80, icon: Code, color: "from-yellow-500 to-yellow-600" },
    { name: "Power BI", percentage: 82, icon: Database, color: "from-green-500 to-green-600" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-500" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="fade-in-section opacity-0 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Technical <span className="text-cyber-blue">Skills</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillsData.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="bg-white dark:bg-cyber-card p-6 rounded-2xl border border-gray-200 dark:border-cyber-blue/20 hover:border-cyber-blue/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyber-blue/10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gradient-to-r from-cyber-blue/20 to-cyber-blue-dark/20 rounded-lg">
                        <IconComponent className="h-5 w-5 text-cyber-blue" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="text-cyber-blue font-bold text-lg">
                      {skill.percentage}%
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className={`skill-bar-fill h-full rounded-full transition-all duration-1000 ease-out ${
                        isVisible ? '' : 'w-0'
                      }`}
                      style={{
                        width: isVisible ? `${skill.percentage}%` : '0%',
                        transitionDelay: `${index * 200}ms`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Skills */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Also Familiar With
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {["ChatGPT", "Lovable", "Gemini", "Perplexity", "Web Development", "Data Analytics"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-cyber-blue/20 to-cyber-blue-dark/20 text-cyber-blue rounded-full border border-cyber-blue/30 hover:border-cyber-blue/50 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
