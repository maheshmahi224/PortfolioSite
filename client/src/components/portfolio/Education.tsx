import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  const educationData = [
    {
      degree: "BTech - Computer Science",
      institution: "Scient Institute of Technology",
      status: "Second Year • Currently Pursuing",
      grade: "In Progress",
      isActive: true,
    },
    {
      degree: "Intermediate",
      institution: "Sri Chaitanya Junior College",
      status: "Completed",
      grade: "96%",
      isActive: false,
    },
    {
      degree: "SSC",
      institution: "TS Model School",
      status: "Completed",
      grade: "97%",
      isActive: false,
    },
  ];

  return (
    <section id="education" className="py-20 bg-cyber-dark dark:bg-cyber-dark">
      <div className="container mx-auto px-6">
        <div className="fade-in-section opacity-0 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            <span className="text-cyber-blue">Education</span> Journey
          </h2>

          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className={`bg-cyber-card p-8 rounded-2xl border transition-all duration-300 hover:border-cyber-blue/40 ${
                  edu.isActive ? 'border-cyber-blue/40 animate-glow' : 'border-cyber-blue/20'
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-cyber-blue/20 rounded-full">
                      <GraduationCap className="h-6 w-6 text-cyber-blue" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-cyber-blue mb-2">{edu.degree}</h3>
                      <p className="text-xl text-gray-300 mb-2">{edu.institution}</p>
                      <p className="text-gray-400">{edu.status}</p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        edu.isActive
                          ? 'bg-cyber-blue/20 text-cyber-blue'
                          : 'bg-green-500/20 text-green-400'
                      }`}
                    >
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Achievement highlight */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyber-blue/20 to-cyber-blue-dark/20 px-6 py-3 rounded-full border border-cyber-blue/30">
              <Award className="h-5 w-5 text-cyber-blue" />
              <span className="text-cyber-blue font-semibold">Consistent Academic Excellence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
