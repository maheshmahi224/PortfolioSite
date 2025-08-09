import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleDownloadResume = () => {
    // Placeholder for resume download
    console.log("Download resume clicked");
  };

  const handleContactClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center cyber-grid relative overflow-hidden pt-20 bg-cyber-dark dark:bg-cyber-dark">
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="fade-in-section opacity-0" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyber-blue to-cyber-blue-dark bg-clip-text text-transparent">
            G. THARAK VARMA
          </h1>
          <p className="text-xl md:text-2xl text-white dark:text-gray-300 mb-8 animate-float">
            Tech Enthusiast | BTech Student | Cyber Security Explorer
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleDownloadResume}
              className="glow-button px-8 py-4 rounded-full"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            <Button
              onClick={handleContactClick}
              variant="outline"
              className="border-2 border-cyber-blue text-cyber-blue px-8 py-4 rounded-full font-semibold hover:bg-cyber-blue hover:text-black transition-all duration-300"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float" style={{ animationDelay: '1s' }}>
        <div className="w-16 h-16 border-2 border-cyber-blue/30 rounded-lg rotate-45"></div>
      </div>
      <div className="absolute bottom-32 right-20 animate-float" style={{ animationDelay: '2s' }}>
        <div className="w-12 h-12 bg-gradient-to-r from-cyber-blue/20 to-transparent rounded-full"></div>
      </div>
      <div className="absolute top-1/2 left-20 animate-float" style={{ animationDelay: '0.5s' }}>
        <div className="w-8 h-8 bg-cyber-blue/20 rounded-full"></div>
      </div>
      <div className="absolute bottom-20 left-1/3 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="w-6 h-6 border-2 border-cyber-blue/40 rounded-full"></div>
      </div>
    </section>
  );
}
