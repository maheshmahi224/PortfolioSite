import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      icon: Linkedin,
      href: "#",
      label: "LinkedIn",
    },
    {
      icon: Github,
      href: "#",
      label: "GitHub",
    },
    {
      icon: Twitter,
      href: "#",
      label: "Twitter",
    },
    {
      icon: Mail,
      href: "mailto:tharakvarma8@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="py-12 bg-cyber-card border-t border-cyber-blue/20">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-cyber-blue mb-4 animate-glow">
            tharak-cyber-light
          </h3>
          
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-cyber-blue transition-colors duration-300 hover:scale-110 transform"
                  aria-label={social.label}
                >
                  <IconComponent className="h-6 w-6" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="border-t border-cyber-blue/20 pt-6">
          <p className="text-gray-400 text-sm">
            © 2024 G. Tharak Varma. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Built with passion for technology and cyber security
          </p>
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-10 left-10 animate-float opacity-20">
          <div className="w-8 h-8 border border-cyber-blue rounded-full"></div>
        </div>
        <div className="absolute bottom-20 right-10 animate-float opacity-20" style={{ animationDelay: '1s' }}>
          <div className="w-6 h-6 bg-cyber-blue/30 rounded-full"></div>
        </div>
      </div>
    </footer>
  );
}
