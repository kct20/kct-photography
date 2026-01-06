import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CarMeetPhotography() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Hero */}
      <section className="relative flex items-center justify-center h-[80vh] bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/60" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Street & Car Meet Photography
          </h1>
          <p className="mt-4 text-lg text-neutral-300 max-w-xl mx-auto">
            Capturing builds, burnout smoke, and late‑night meets — one frame at a time.
          </p>
          <Button className="mt-6 rounded-2xl">View Gallery</Button>
        </motion.div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
          <h2 className="text-3xl font-semibold mb-4">About Me</h2>
          <p className="text-neutral-300 leading-relaxed">
            I specialize in car meet and automotive photography, focusing on raw moments,
            clean compositions, and the culture behind every build. From static shots to
            rolling features, my goal is to make your car look as legendary as it feels.
          </p>
        </motion.div>
        <Card className="bg-neutral-900 border-neutral-800 rounded-2xl">
          <CardContent className="p-6">
            <ul className="space-y-3 text-neutral-300">
              <li>📸 Car Meets & Shows</li>
              <li>🚗 Rolling Shots</li>
              <li>🔥 Night Meets & Cinematic Edits</li>
              <li>📍 Local & Event Coverage</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Gallery */}
      <section className="px-6 py-16 bg-neutral-900">
        <h2 className="text-3xl font-semibold text-center mb-10">Gallery</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <img
                src={`https://source.unsplash.com/800x600/?car,${i}`}
                alt="Car photography"
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold">Book a Shoot</h2>
        <p className="text-neutral-300 mt-3">
          Want your car featured? Let’s set something up.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Button variant="secondary" className="rounded-2xl">
            Instagram
          </Button>
          <Button className="rounded-2xl">Email Me</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-neutral-500 text-sm">
        © {new Date().getFullYear()} Car Meet Photography
      </footer>
    </div>
  );
}
