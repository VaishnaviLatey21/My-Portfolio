import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, TerminalSquare, Loader2, MapPin, Mail, Phone, FileText, Briefcase } from "lucide-react";
import { useCreateMessage } from "@/hooks/use-messages";
import { api, type MessageInput } from "@shared/routes";

export function Contact() {
  const { mutate: sendMessage, isPending } = useCreateMessage();
  const availabilityRoles = [
    "DevOps Engineering positions",
    "Platform Engineering roles",
    "Cloud Engineering opportunities",
    "Infrastructure Engineering roles",
    "SRE positions",
  ];

  const form = useForm<MessageInput>({
    resolver: zodResolver(api.messages.create.input),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: MessageInput) => {
    sendMessage(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <section id="contact" className="py-24 relative border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold flex justify-center items-center gap-3">
            <span className="text-primary font-mono text-2xl">05.</span> 
            Initiate Contact
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Whether you have a question, an infrastructure challenge, or just want to say hi, 
            my inbox is open. I'll get back to you as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[0.95fr_1.35fr] gap-8 items-start">
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel border border-border rounded-2xl p-6 sm:p-8"
          >
            <h3 className="text-xl font-bold mb-6">Contact Details</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-mono text-muted-foreground">Location</p>
                  <p className="text-foreground">United Kingdom</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-mono text-muted-foreground">Email</p>
                  <a
                    href="mailto:vaishnavi.late31@gmail.com"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    vaishnavi.late31@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-mono text-muted-foreground">Phone</p>
                  <a href="tel:+447823561186" className="text-foreground hover:text-primary transition-colors">
                    +44 7823561186
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-mono text-muted-foreground">Resume</p>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    View Resume
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/60">
              <h4 className="text-base font-semibold flex items-center gap-2 mb-4">
                <Briefcase className="w-4 h-4 text-primary" />
                Available Immediately For
              </h4>
              <ul className="space-y-2">
                {availabilityRoles.map((role) => (
                  <li key={role} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary shrink-0">-</span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-1 border border-border rounded-2xl shadow-2xl relative"
          >
            {/* Terminal styling top bar for form */}
            <div className="bg-[#1A1A24] px-4 py-3 rounded-t-xl flex items-center justify-between border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                <TerminalSquare className="w-3 h-3" /> ./send_message.sh
              </div>
              <div className="w-10"></div>
            </div>

            <div className="p-6 sm:p-10 bg-card rounded-b-xl">
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-mono text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">{`>`}</span> Name
                    </label>
                    <input
                      id="name"
                      disabled={isPending}
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground font-sans focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all disabled:opacity-50"
                      placeholder="Jane Doe"
                      {...form.register("name")}
                    />
                    {form.formState.errors.name && (
                      <p className="text-xs text-destructive font-mono mt-1">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-mono text-muted-foreground flex items-center gap-2">
                      <span className="text-primary">{`>`}</span> Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      disabled={isPending}
                      className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground font-sans focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all disabled:opacity-50"
                      placeholder="jane@example.com"
                      {...form.register("email")}
                    />
                    {form.formState.errors.email && (
                      <p className="text-xs text-destructive font-mono mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-mono text-muted-foreground flex items-center gap-2">
                    <span className="text-primary">{`>`}</span> Message payload
                  </label>
                  <textarea
                    id="message"
                    disabled={isPending}
                    rows={5}
                    className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground font-sans focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all resize-none disabled:opacity-50"
                    placeholder="Hello, I'd like to discuss a potential opportunity..."
                    {...form.register("message")}
                  />
                  {form.formState.errors.message && (
                    <p className="text-xs text-destructive font-mono mt-1">
                      {form.formState.errors.message.message}
                    </p>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full sm:w-auto px-8 py-4 rounded-lg bg-primary text-primary-foreground font-mono font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all box-glow disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> 
                        Send
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
