import { useState } from "react";
import { Shield, Code, BarChart3, Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Certifications() {
  const [hoveredCert, setHoveredCert] = useState<number | null>(null);

  const certificationsData = [
    {
      title: "Cyber Security",
      provider: "Coursera",
      year: "2024",
      icon: Shield,
      color: "from-cyber-blue to-cyber-blue-dark",
      isHolographic: true,
    },
    {
      title: "HTML",
      provider: "Udemy",
      year: "2023",
      icon: Code,
      color: "from-orange-500 to-orange-600",
      isHolographic: false,
    },
    {
      title: "Power BI",
      provider: "LinkedIn Learning",
      year: "2024",
      icon: BarChart3,
      color: "from-blue-500 to-blue-600",
      isHolographic: false,
    },
  ];

  const handleViewCertificate = (title: string) => {
    console.log(`View certificate: ${title}`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    e.currentTarget.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section id="certifications" className="py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-500">
      <div className="container mx-auto px-6">
        <div className="fade-in-section opacity-0 max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            <span className="text-cyber-blue">Certifications</span> & Achievements
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certificationsData.map((cert, index) => {
              const IconComponent = cert.icon;
              
              return (
                <div
                  key={cert.title}
                  className={`p-8 rounded-2xl transition-all duration-300 ${
                    cert.isHolographic
                      ? 'holographic-cert animate-hologram relative overflow-hidden'
                      : 'bg-white dark:bg-cyber-card border border-gray-200 dark:border-cyber-blue/20 hover:border-cyber-blue/40'
                  }`}
                  onMouseMove={cert.isHolographic ? handleMouseMove : undefined}
                  onMouseLeave={cert.isHolographic ? handleMouseLeave : undefined}
                  onMouseEnter={() => setHoveredCert(index)}
                  style={{
                    transformStyle: 'preserve-3d',
                    perspective: '1000px',
                  }}
                >
                  <div className="relative z-10 text-center">
                    <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-full flex items-center justify-center mx-auto mb-4 ${
                      cert.isHolographic ? 'animate-glow' : ''
                    }`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-2 ${
                      cert.isHolographic ? 'text-cyber-blue' : 'text-gray-900 dark:text-cyber-blue'
                    }`}>
                      {cert.title}
                    </h3>
                    
                    <p className={`mb-2 ${
                      cert.isHolographic ? 'text-gray-300' : 'text-gray-600 dark:text-gray-300'
                    }`}>
                      {cert.provider}
                    </p>
                    
                    <p className={`text-sm mb-4 ${
                      cert.isHolographic ? 'text-gray-400' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {cert.year}
                    </p>
                    
                    <Button
                      onClick={() => handleViewCertificate(cert.title)}
                      className={cert.isHolographic ? 'glow-button' : `bg-gradient-to-r ${cert.color} hover:scale-105`}
                      size="sm"
                    >
                      <Award className="mr-2 h-4 w-4" />
                      View Certificate
                    </Button>
                  </div>

                  {/* Holographic shimmer effect for the special certificate */}
                  {cert.isHolographic && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-blue/10 to-transparent transform -skew-x-12 -translate-x-full animate-pulse opacity-50"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Achievement Summary */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyber-blue/20 to-cyber-blue-dark/20 px-6 py-3 rounded-full border border-cyber-blue/30">
              <Award className="h-5 w-5 text-cyber-blue" />
              <span className="text-cyber-blue font-semibold">
                Continuously learning and earning certifications
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
