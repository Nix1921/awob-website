import { motion } from 'motion/react';
import { Leaf, Droplets, Wind, ShieldCheck, Recycle, Heart } from 'lucide-react';

const reasons = [
  {
    icon: Leaf,
    title: 'Rapidly Renewable',
    text: 'Bamboo is one of the fastest-growing plants on Earth. Some species grow up to 91 centimetres in a single day. Unlike hardwood trees that take decades to mature, bamboo reaches harvest-ready height in just 3–5 years. And because it regrows from its existing root system, harvesting doesn\'t require replanting — the forest simply continues to grow.',
  },
  {
    icon: Droplets,
    title: 'Water-Wise',
    text: 'Cotton farming consumes enormous quantities of water — roughly 10,000 litres to produce a single kilogram of cotton fabric. Bamboo, by contrast, thrives on natural rainfall alone. No irrigation systems, no depleted aquifers, no water stress on surrounding ecosystems.',
  },
  {
    icon: Wind,
    title: 'Carbon Negative',
    text: 'A bamboo grove absorbs more carbon dioxide and releases 35% more oxygen than an equivalent stand of hardwood trees. By choosing bamboo products, you\'re actively supporting a material that pulls carbon from the atmosphere rather than adding to it.',
  },
  {
    icon: ShieldCheck,
    title: 'No Pesticides Required',
    text: 'Bamboo contains a natural bio-agent called "bamboo kun" that resists pests and fungi without any chemical intervention. This means bamboo can be grown organically as a matter of course — no pesticides, no herbicides, no chemical runoff into soil and waterways.',
  },
  {
    icon: Recycle,
    title: 'Zero Waste',
    text: 'Virtually every part of the bamboo plant can be used. The stalks become building materials, furniture, and textiles. The leaves are used in tea and traditional medicine. The shoots are a culinary staple across Asia. Even the processing byproducts find secondary uses. It\'s a plant that gives everything and wastes nothing.',
  },
  {
    icon: Heart,
    title: 'Gentle on Skin',
    text: 'Bamboo fabric isn\'t just good for the planet — it\'s remarkably good for the people who wear and sleep in it. Naturally hypoallergenic, antibacterial, and moisture-wicking, bamboo textiles are especially kind to sensitive skin, allergy sufferers, and anyone who runs warm at night.',
  },
];

export default function SustainabilityPage() {
  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-bamboo-500 mb-4">Sustainability</p>
          <h1 className="font-serif text-4xl md:text-6xl text-bamboo-900 mb-6">Why Bamboo?</h1>
          <p className="text-bamboo-700 text-lg font-light max-w-2xl mx-auto">
            Bamboo isn't just sustainable — it's regenerative. Here's what makes it extraordinary.
          </p>
        </motion.div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-24">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex gap-5"
            >
              <r.icon size={28} className="text-bamboo-500 shrink-0 mt-1" strokeWidth={1.5} />
              <div>
                <h3 className="font-serif text-2xl text-bamboo-900 mb-3">{r.title}</h3>
                <p className="text-bamboo-700 font-light leading-relaxed">{r.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Commitment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-bamboo-900 text-earth-50 rounded-2xl p-10 md:p-16"
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-6">Our Commitment</h2>
          <p className="text-bamboo-200 font-light text-lg leading-relaxed max-w-3xl">
            We source our bamboo products from suppliers who share our values — prioritising ethical manufacturing, fair labour practices, and minimal environmental impact at every stage of production. We're not perfect, and we don't pretend to be. But we believe that every small choice adds up, and that choosing bamboo over conventional materials is one of the easiest meaningful changes you can make.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
