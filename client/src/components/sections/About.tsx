import { motion } from "framer-motion";
import { HardDrive, Workflow, ShieldCheck, Activity } from "lucide-react";

const corePillars = [
  {
    title: "Infrastructure",
    icon: HardDrive,
    description: "Build reliable, scalable cloud-native foundations that keep products fast and resilient.",
  },
  {
    title: "Automation",
    icon: Workflow,
    description: "Reduce toil with repeatable pipelines, IaC, and engineering workflows that ship confidently.",
  },
  {
    title: "Security",
    icon: ShieldCheck,
    description: "Embed secure-by-design practices across delivery, runtime, and platform operations.",
  },
  {
    title: "Observability",
    icon: Activity,
    description: "Turn telemetry into actionable insight so teams can detect, diagnose, and recover quickly.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 relative border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-primary font-mono text-2xl">00.</span>
            About Me
          </h2>
          <p className="text-muted-foreground font-mono mt-2 ml-10">~/about/profile.md</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 rounded-2xl border border-border/70"
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              I am a <span className="text-primary font-semibold">DevOps/Cloud </span> Engineer with{" "}
              3.5+ years of experience building{" "}
              scalable,{" "}
              reliable, and{" "}
              automated cloud platforms.
              My expertise includes <span className="text-primary font-semibold">Kubernetes</span>,{" "}
              <span className="text-primary font-semibold">Docker</span>,{" "}
              <span className="text-primary font-semibold">Terraform</span>,{" "}
              <span className="text-primary font-semibold">AWS</span>, and{" "}
              <span className="text-primary font-semibold">CI/CD</span> tools such as{" "}
              <span className="text-primary font-semibold">Jenkins</span> and{" "}
              <span className="text-primary font-semibold">GitLab</span>, focusing on{" "}
              cloud-native microservices infrastructure.
              I enjoy designing end-to-end DevOps solutions{" "}
              including <span className="text-primary font-semibold">infrastructure automation</span>,{" "}
              <span className="text-primary font-semibold">GitOps workflows</span>,{" "}
              <span className="text-primary font-semibold">observability</span>, and{" "}
              secure deployment pipelines.
              Currently pursuing an <span className="text-primary font-semibold">MSc in Cloud Computing</span> at the
              University of Leicester while expanding my skills in{" "}
              <span className="text-primary font-semibold">Kubernetes</span>,{" "}
              <span className="text-primary font-semibold">platform engineering</span>, and{" "}
              <span className="text-primary font-semibold">DevSecOps</span>.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="text-lg font-semibold mb-5">Core Pillars</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {corePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-border bg-background/50 p-5 hover:border-primary/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">{pillar.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
