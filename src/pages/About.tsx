import { motion } from 'motion/react';

export default function About() {
  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-bamboo-500 mb-4">About Us</p>
          <h1 className="font-serif text-4xl md:text-6xl text-bamboo-900 mb-6">Our Story</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <div className="aspect-[16/7] overflow-hidden rounded-2xl bg-earth-100 mb-16">
            <img
              src="https://images.unsplash.com/photo-1550005809-91ad75fb315f?auto=format&fit=crop&q=80&w=1600"
              alt="Bamboo forest"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6 text-bamboo-700 font-light text-lg leading-relaxed"
        >
          <p>
            A World of Bamboo started with a simple question: why aren't more of the things we use every day made from one of the most sustainable materials on Earth?
          </p>
          <p>
            Bamboo grows faster than almost any other plant, requires no pesticides, uses a fraction of the water that cotton demands, and regenerates from its own roots after harvest. It produces fabric that's silky soft, naturally antibacterial, and temperature-regulating. It makes homewares that are lightweight, durable, and beautiful. And yet, most households are still filled with products made from materials that take far more from the planet than they give back.
          </p>
          <p>
            We set out to change that — not with lectures or guilt, but by curating a collection of bamboo products so genuinely lovely that choosing sustainable feels like choosing the best option, not the worthy one.
          </p>
          <p>
            Every product in our range is selected for quality first. We believe sustainability shouldn't mean compromise. Our bamboo bed sheets are silkier than cotton sateen. Our quilts are lighter and more breathable than synthetic fills. Our towels stay fresher longer. When the sustainable choice is also the better choice, it's not a hard decision at all.
          </p>
          <p>
            We're a small Australian business, and we take that personally. Every order is packed with care, every customer question gets a real answer, and every product we stock is something we'd happily use in our own homes.
          </p>
          <p className="text-bamboo-900 font-serif text-2xl italic mt-12">
            Welcome to A World of Bamboo. We're glad you're here.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
