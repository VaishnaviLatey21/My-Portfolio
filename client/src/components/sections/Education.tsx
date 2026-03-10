import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "MSc Cloud Computing",
      school: "University of Leicester",
      location: "United Kingdom",
      period: "2025 - 2026",
      status: "In Progress",
      grade: "First Class with Distinction",
      modules: [
        "Mobile and Web Application",
        "Internet and Cloud Computing",
        "Agile Cloud Automation",
        "Cyber Security",
        "Service-Oriented Architecture",
        "Generative Development",
        "Service Design",
      ],
    },
    {
      degree: "Bachelor of Engineering",
      specialization: "Computer Science",
      school: "University of Pune",
      location: "India",
      period: "2017 - 2021",
      status: "Graduated",
      cgpa: "9.4/10",
    },
  ];

  return (
    <section className="py-24 relative border-t border-border/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold inline-flex items-center justify-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            Education & Certifications
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl border border-border relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold">{edu.degree}</h3>
                <span className={`text-xs font-mono px-2 py-1 rounded-full ${
                  edu.status === "In Progress" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-primary/10 text-primary border border-primary/20"
                }`}>
                  {edu.period}
                </span>
              </div>
              
              <p className="text-muted-foreground font-medium mb-2">{edu.school}</p>

              {/* {edu.specialization && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-semibold text-foreground">Specialization:</span> {edu.specialization}
                </p>
              )} */}

              {edu.cgpa && (
                <p className="text-sm text-muted-foreground mb-2">
                  <span className="font-semibold text-foreground">CGPA:</span> {edu.cgpa}
                </p>
              )}

              {edu.grade && (
                <p className="text-sm text-muted-foreground mb-3">
                  <span className="font-semibold text-foreground">Grade:</span> {edu.grade}
                </p>
              )}
              
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground font-mono">
                <MapPin className="w-4 h-4 text-primary" /> {edu.location}
              </div>

              {/* {Array.isArray(edu.modules) && edu.modules.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-sm font-semibold mb-2">Modules</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {edu.modules.join(", ")}
                  </p>
                </div>
              )} */}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
