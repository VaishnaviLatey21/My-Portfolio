import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl font-bold">Vaishnavi Late</p>
          <p className="text-sm text-muted-foreground mt-1">DevOps Engineer</p>
          <div className="flex items-center justify-center gap-5 mt-4">
            <a
              href="https://github.com/VaishnaviLatey21"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
              <span className="sr-only">Git</span>
            </a>
            <a
              href="https://www.linkedin.com/in/vaishnavi-late-063652198/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:vaishnavi.late31@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
