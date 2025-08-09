import { User } from "lucide-react";
import profileImg from "@assets/Screenshot 2025-08-08 094528_1754738051540.png";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-500">
      <div className="container mx-auto px-6">
        <div className="fade-in-section opacity-0 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            About <span className="text-cyber-blue">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-800 dark:text-gray-300 leading-relaxed">
                I am G. Tharak, a second-year BTech student at Scient Institute of Technology with a keen interest in Cyber Security and Web Development. I strive to learn and grow with each project, always pushing the limits of technology.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold text-cyber-blue">Email</h4>
                  <p className="text-gray-800 dark:text-gray-300">tharakvarma8@gmail.com</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-cyber-blue">Phone</h4>
                  <p className="text-gray-800 dark:text-gray-300">9063125997</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-cyber-blue">Location</h4>
                  <p className="text-gray-800 dark:text-gray-300">India</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-cyber-blue">Status</h4>
                  <p className="text-gray-800 dark:text-gray-300">BTech Student</p>
                </div>
              </div>
            </div>

            <div className="relative">
              {/* Profile image with cyber effects */}
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-cyber-blue/20 to-cyber-blue-dark/20 rounded-2xl border-2 border-cyber-blue/30 overflow-hidden animate-glow">
                <img 
                  src={profileImg}
                  alt="G. Tharak Varma - Profile"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyber-blue rounded-full animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 border-2 border-cyber-blue rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
              <div className="absolute top-1/4 -left-6 w-4 h-4 bg-cyber-blue/50 rounded-full animate-float" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute bottom-1/4 -right-6 w-5 h-5 border border-cyber-blue rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
