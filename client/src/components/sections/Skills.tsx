import { motion } from "framer-motion";
import { Cloud, Server, Cpu, Database, Code2, Wrench } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiAmazon,
  SiAmazoneks,
  SiAmazonrds,
  SiAwslambda,
  SiAmazoncloudwatch,
  SiAwselasticloadbalancing,
  SiDocker,
  SiKubernetes,
  SiHelm,
  SiGit,
  SiJenkins,
  SiGitlab,
  SiGithubactions,
  SiArgo,
  SiTerraform,
  SiAnsible,
  SiOpentofu,
  SiIstio,
  SiFalco,
  SiPrometheus,
  SiGrafana,
  SiElastic,
  SiDatadog,
  SiOpentelemetry,
  SiGnubash,
  SiPython,
  SiJavascript,
  SiGo,
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
} from "react-icons/si";

type SkillVisual =
  | {
      kind: "icon";
      Icon: IconType;
      color: string;
    }
  | {
      kind: "image";
      src: string;
    };

const azureLogo =
  "https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg";
const kyvernoLogo = "https://kyverno.io/images/favicon-96x96.png";

const skillVisuals: Record<string, SkillVisual> = {
  AWS: { kind: "icon", Icon: SiAmazon, color: "#FF9900" },
  "Amazon EKS": { kind: "icon", Icon: SiAmazoneks, color: "#FF9900" },
  "Azure AKS": { kind: "image", src: azureLogo },
  RDS: { kind: "icon", Icon: SiAmazonrds, color: "#FF9900" },
  VPC: { kind: "icon", Icon: SiAmazon, color: "#FF9900" },
  Lambda: { kind: "icon", Icon: SiAwslambda, color: "#FF9900" },
  Docker: { kind: "icon", Icon: SiDocker, color: "#2496ED" },
  Kubernetes: { kind: "icon", Icon: SiKubernetes, color: "#326CE5" },
  Helm: { kind: "icon", Icon: SiHelm, color: "#0F1689" },
  AutoScaling: { kind: "icon", Icon: SiAwselasticloadbalancing, color: "#FF9900" },
  Git: { kind: "icon", Icon: SiGit, color: "#F05032" },
  Jenkins: { kind: "icon", Icon: SiJenkins, color: "#D24939" },
  "GitLab CI": { kind: "icon", Icon: SiGitlab, color: "#FC6D26" },
  "GitHub Actions": { kind: "icon", Icon: SiGithubactions, color: "#2088FF" },
  ArgoCD: { kind: "icon", Icon: SiArgo, color: "#EF7B4D" },
  Terraform: { kind: "icon", Icon: SiTerraform, color: "#7B42BC" },
  Ansible: { kind: "icon", Icon: SiAnsible, color: "#EE0000" },
  OpenTofu: { kind: "icon", Icon: SiOpentofu, color: "#FFDA18" },
  Istio: { kind: "icon", Icon: SiIstio, color: "#466BB0" },
  Falco: { kind: "icon", Icon: SiFalco, color: "#00AEC7" },
  Kyverno: { kind: "image", src: kyvernoLogo },
  Prometheus: { kind: "icon", Icon: SiPrometheus, color: "#E6522C" },
  Grafana: { kind: "icon", Icon: SiGrafana, color: "#F46800" },
  CloudWatch: { kind: "icon", Icon: SiAmazoncloudwatch, color: "#FF9900" },
  ELK: { kind: "icon", Icon: SiElastic, color: "#005571" },
  Loki: { kind: "icon", Icon: SiGrafana, color: "#F46800" },
  Datadog: { kind: "icon", Icon: SiDatadog, color: "#632CA6" },
  OpenTelemetry: { kind: "icon", Icon: SiOpentelemetry, color: "#FF6C37" },
  Bash: { kind: "icon", Icon: SiGnubash, color: "#4EAA25" },
  Python: { kind: "icon", Icon: SiPython, color: "#3776AB" },
  JavaScript: { kind: "icon", Icon: SiJavascript, color: "#F7DF1E" },
  Go: { kind: "icon", Icon: SiGo, color: "#00ADD8" },
  React: { kind: "icon", Icon: SiReact, color: "#61DAFB" },
  "Node.js": { kind: "icon", Icon: SiNodedotjs, color: "#339933" },
  SQL: { kind: "icon", Icon: SiPostgresql, color: "#4169E1" },
  MongoDB: { kind: "icon", Icon: SiMongodb, color: "#47A248" },
  PostgreSQL: { kind: "icon", Icon: SiPostgresql, color: "#4169E1" },
};

export function Skills() {
  const skillCategories = [
    {
      title: "Cloud Platforms",
      icon: <Cloud className="w-5 h-5 text-blue-400" />,
      skills: ["AWS", "Amazon EKS", "Azure AKS", "RDS", "VPC", "Lambda"],
    },
    {
      title: "Containers & Orchestration",
      icon: <Server className="w-5 h-5 text-primary" />,
      skills: ["Docker", "Kubernetes", "Helm", "AutoScaling"],
    },
    {
      title: "CI/CD & GitOps",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      skills: ["Git", "Jenkins", "GitLab CI", "GitHub Actions", "ArgoCD"],
    },
    {
      title: "IaC & Security",
      icon: <Wrench className="w-5 h-5 text-orange-400" />,
      skills: ["Terraform", "Ansible", "OpenTofu", "Istio", "Falco", "Kyverno"],
    },
    {
      title: "Monitoring & Observability",
      icon: <Code2 className="w-5 h-5 text-red-400" />,
      skills: ["Prometheus", "Grafana", "CloudWatch", "ELK", "Loki", "Datadog", "OpenTelemetry"],
    },
    {
      title: "Languages & Databases",
      icon: <Database className="w-5 h-5 text-yellow-400" />,
      skills: ["Bash", "Python", "JavaScript", "Go", "React", "Node.js", "SQL", "MongoDB", "PostgreSQL"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-24 relative bg-secondary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-primary font-mono text-2xl">01.</span>
            Technologies & Tools
          </h2>
          <p className="text-muted-foreground font-mono mt-2 ml-10">~/skills/inventory.json</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-panel p-6 rounded-xl hover:-translate-y-1 transition-transform duration-300 border border-border hover:border-primary/30"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-border/50 pb-4">
                <div className="p-2 bg-background rounded-lg border border-border">{category.icon}</div>
                <h3 className="font-semibold text-lg">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIdx) => {
                  const visual = skillVisuals[skill];
                  return (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 text-sm font-mono bg-background border border-border rounded-md text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-default"
                    >
                      {visual && (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary/70 border border-border/60 shadow-[0_0_12px_rgba(34,211,238,0.18)]">
                          {visual.kind === "icon" ? (
                            <visual.Icon
                              className="h-3.5 w-3.5"
                              style={{ color: visual.color }}
                              aria-hidden="true"
                            />
                          ) : (
                            <img
                              src={visual.src}
                              alt={`${skill} logo`}
                              className="h-3.5 w-3.5 object-contain"
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = "https://cdn.simpleicons.org/kubernetes/326CE5";
                              }}
                            />
                          )}
                        </span>
                      )}
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
