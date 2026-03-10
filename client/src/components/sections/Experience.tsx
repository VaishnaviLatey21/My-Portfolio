import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      role: "DevOps Engineer",
      company: "Infosys Ltd.",
      period: "Nov 2021 - Dec 2024",
      highlights: [
        "Designed and implemented AWS EKS clusters, Lambda functions, S3 storage, and RDS databases, ensuring scalability and reliability across production workloads.",
        "Deployed containerized Spring Boot microservices and PostgreSQL databases on Kubernetes, enabling high availability and self-healing through rolling updates and liveness/readiness/startup probes.",
        "Automated infrastructure provisioning and configuration using Terraform, reducing manual setup by 60%.",
        "Built and optimized Jenkins and GitLab CI/CD pipelines for build, test, security scanning, image push, and deployment stages, accelerating release cycles from 2 weeks to 3 days.",
        "Implemented GitOps workflows with ArgoCD for declarative configuration management, ensuring reliable version control, rollback, and synchronization between Git and Kubernetes clusters.",
        "Integrated a centralized logging and monitoring stack using Fluent Bit, Prometheus, Grafana, and Loki, enabling real-time visibility into system performance and reducing incident detection time by 35%.",
        "Designed and implemented high-availability and disaster recovery strategies with multi-AZ deployments, automated backups, health checks, and failover configurations to ensure business continuity.",
      ],
    }
  ];

  return (
    <section id="experience" className="py-24 relative border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-primary font-mono text-2xl">02.</span> 
            Experience Log
          </h2>
          <p className="text-muted-foreground font-mono mt-2 ml-10">~/career/history.txt</p>
        </motion.div>

        <div className="space-y-12 ml-4 sm:ml-10 relative">
          {/* Vertical Line */}
          <div className="absolute top-0 bottom-0 left-[11px] w-[2px] bg-border" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative pl-12"
            >
              {/* Timeline Node */}
              <div className="absolute left-0 top-1.5 w-6 h-6 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-primary rounded-full" />
              </div>

              <div className="glass-panel p-6 rounded-xl hover:border-primary/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                      {exp.role} 
                      <span className="text-primary">@ {exp.company}</span>
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono mt-2">
                      <Briefcase className="w-4 h-4" /> Full-time
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 className="w-5 h-5 text-primary/70 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
