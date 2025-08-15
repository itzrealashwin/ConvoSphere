import { Github, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const socialLinks = [
    { icon: Github, href: "https://github.com/itzrealashwin", label: "GitHub" },
    { icon: Twitter, href: "https://x.com/itzrealashwin", label: "Twitter" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/itzrealashwin/", label: "LinkedIn" },
  ];

  return (
    <footer className="relative border-t border-white/10 backdrop-blur-md bg-gradient-to-t from-black/30 via-black/20 to-transparent">
      {/* Glow Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300" />

      <div className="container mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Social Media */}
        <div className="flex gap-4">
          {socialLinks.map((social) => (
            <Button
              key={social.label}
              size="icon"
              variant="ghost"
              asChild
              className="h-10 w-10 rounded-full bg-white/10 border border-white/20 hover:bg-gradient-to-tr hover:from-purple-500/30 hover:to-pink-500/30 transition-all"
            >
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5 text-white" />
              </a>
            </Button>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-sm text-white/70 text-center sm:text-right">
          © 2025 <span className="text-white">itzrealashwin</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
