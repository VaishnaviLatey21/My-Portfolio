import { motion } from "framer-motion";
import { Terminal, Mail, ChevronRight, Github, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "deploy --target=cloud --auto-scale=true";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Column - Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            <span className="font-normal text-muted-foreground block mb-3 text-[18px] tracking-wide">Hello, I'm</span>
            Vaishnavi Late
          </h1>
          <span className="font-semibold text-muted-foreground block mb-1 text-3xl">
            DevOps Engineer
          </span>
          <p className="text-sm sm:text-base text-muted-foreground/90 font-mono">
            United Kingdom (open to relocate) | Remote Roles
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-4">
            <a
              href="https://github.com/VaishnaviLatey21"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-secondary/30 border border-border/50 flex items-center gap-2 hover-elevate transition-all group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors relative z-10" />
              <span className="font-mono text-sm text-foreground relative z-10">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vaishnavi-late/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-secondary/30 border border-border/50 flex items-center gap-2 hover-elevate transition-all group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors relative z-10" />
              <span className="font-mono text-sm text-foreground relative z-10">LinkedIn</span>
            </a>
            <a
              href="mailto:vaishnavi.late31@gmail.com"
              className="px-4 py-2 rounded-xl bg-secondary/30 border border-border/50 flex items-center gap-2 hover-elevate transition-all group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors relative z-10" />
              <span className="font-mono text-sm text-foreground relative z-10">Email</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-6">
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-md font-medium font-mono text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] active:scale-95"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-md font-medium font-mono text-sm border border-border hover:bg-secondary transition-all active:scale-95"
            >
              Initialize Contact
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-md font-medium font-mono text-sm border border-border hover:bg-secondary transition-all active:scale-95 flex items-center gap-2"
            >
              View Deployments <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>

        {/* Right Column - Terminal Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full"
        >
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex-1 text-center font-mono text-xs text-muted-foreground flex items-center justify-center gap-2">
                <Terminal className="w-3 h-3" /> bash - root@devops-node
              </div>
            </div>
            <div className="p-6 font-mono text-sm sm:text-base leading-relaxed bg-[#0D0D12]">
              <div className="flex items-center text-primary mb-2">
                <span className="mr-2">~/Terraform $</span>
                <span>{typedText}</span>
                <span className="w-2 h-5 bg-primary ml-1 animate-pulse"></span>
              </div>

              {typedText.length === fullText.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-muted-foreground mt-4 space-y-2"
                >
                  <p className="text-blue-400">Loading configurations...</p>
                  <p className="text-green-400">✔ Cloud & DevOps Engineer with 3.5+ years of experience in building scalable cloud-native infrastructure and automating deployment workflows. Passionate about Kubernetes, cloud architecture, and creating reliable platforms using modern DevOps practices.</p>
                  {/* <p>Name: Vaishnavi Late</p> */}
                  <p>Open for Roles: DevOps Engineer / Cloud Engineer / Platform Engineer / SRE / Infrastructure / Linux Engineer</p>
                  <p className="text-yellow-400 mt-2">Status: Ready for new opportunities</p>
                  <div className="mt-4 flex items-center text-primary">
                    <span className="mr-2">~/Terraform $</span>
                    <span className="w-2 h-5 bg-primary ml-1 animate-pulse"></span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
