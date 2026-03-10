import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Github } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "Cloud-Native Microservices Deployment on Kubernetes with GitOps & CI/CD",
      period: "Apr 2025 - Jun 2025",
      summary: [
        "Built an enterprise Kubernetes platform for 4 Spring Boot microservices and PostgreSQL.",
        "Containerized services with Docker multi-stage builds for efficient, consistent delivery.",
        "Designed Deployments, Services, TLS Ingress, HPA, and zero-downtime rollout probes.",
        "Automated CI/CD in GitLab for lint, test, security scans, image push, and staged release.",
        "Implemented GitOps with Argo CD and added full observability using Prometheus, Grafana, Fluent Bit, and Loki/ELK.",
      ],
      tags: ["Kubernetes", "Docker", "Spring Boot", "PostgreSQL", "GitLab CI/CD", "Argo CD", "Prometheus", "Grafana"],
      links: {
        github: "#",
        live: "#",
      },
    },
    {
      title: "Enterprise Internal Developer Platform (Project Nexus)",
      period: "Platform Engineering Initiative",
      summary: [
        "Created a cloud-native Internal Developer Platform to simplify large-scale service operations.",
        "Supported 30 microservices across Go, Python, and Node.js on AWS Kubernetes.",
        "Automated infrastructure provisioning and GitOps-based deployments for consistent environments.",
        "Enabled dynamic node provisioning to optimize cost and cluster resource utilization.",
        "Integrated observability, tracing, and DevSecOps controls with a self-service developer workflow.",
      ],
      tags: ["Internal Developer Platform", "Kubernetes", "AWS", "GitOps", "DevSecOps", "Go", "Python", "Node.js"],
      links: {
        github: "#",
        live: "#",
      },
    },
  ];

  return (
    <section id="projects" className="py-24 relative bg-secondary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-primary font-mono text-2xl">03.</span> 
            Projects
          </h2>
          <p className="text-muted-foreground font-mono mt-2 ml-10">~/projects/ls -la</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-xl border border-border hover:border-primary/40 transition-all p-8 flex flex-col group relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 text-border/20 group-hover:text-primary/5 transition-colors duration-500 pointer-events-none">
                <FolderGit2 className="w-40 h-40" />
              </div>

              <div className="flex justify-between items-center mb-6 relative z-10">
                <div className="p-3 bg-primary/10 text-primary rounded-lg">
                  <FolderGit2 className="w-6 h-6" />
                </div>
                <div className="flex gap-4">
                  <a href={project.links.github} className="text-muted-foreground hover:text-primary transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href={project.links.live} className="text-muted-foreground hover:text-primary transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors relative z-10">
                {project.title}
              </h3>

              <p className="font-mono text-xs text-primary/80 mb-4 relative z-10">{project.period}</p>

              <ul className="space-y-2 mb-8 relative z-10">
                {project.summary.map((point, pIdx) => (
                  <li key={pIdx} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                    <span className="text-primary shrink-0">-</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 relative z-10">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="font-mono text-xs text-primary bg-primary/5 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
