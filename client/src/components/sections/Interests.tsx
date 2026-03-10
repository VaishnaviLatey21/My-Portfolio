import { motion } from "framer-motion";
import art from "../../../../attached_assets/art.jpeg";

const interests = [
  {
    name: "Reading",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Painting",
    image:
      art,
  },
  {
    name: "Travel & Culture",
    image:
      "https://t4.ftcdn.net/jpg/04/03/59/41/360_F_403594168_1W9Va5FHTeVkkli8VzPW1Gk5sPqeQ7rH.jpg",
  },
  {
    name: "Exploring",
    image:
      "data:image/jpeg;base64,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",
  },
  {
    name: "Formula 1",
    image: "https://npr.brightspotcdn.com/dims3/default/strip/false/crop/5152x3435+0+0/resize/5152x3435!/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2Fa5%2F1f%2Fe4077fab425691b76ecec0376bf8%2Fap24329270004727.jpg",
  },
  {
    name: "Music",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=200&q=80",
  },
];

const marqueeItems = [...interests, ...interests];

export function Interests() {
  return (
    <section id="interests" className="py-24 relative bg-secondary/20 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="text-primary font-mono text-2xl">04.</span>
            Interests
          </h2>
          <p className="text-muted-foreground font-mono mt-2 ml-10">~/interests/marquee</p>
        </motion.div>

        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-background/50 p-4">
          <motion.div
            className="flex w-max items-center gap-5"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            {marqueeItems.map((interest, idx) => (
              <div
                key={`${interest.name}-${idx}`}
                className="relative h-44 w-72 shrink-0 overflow-hidden rounded-2xl border border-border/60 group"
              >
                <img
                  src={interest.image}
                  alt={interest.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-white font-semibold tracking-wide">{interest.name}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
