import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How do I care for bamboo bedding?',
    a: "Machine wash on a gentle cycle in cold water. Tumble dry on low or line dry. Bamboo fabric gets softer with every wash. Avoid bleach and fabric softeners — bamboo doesn't need them.",
  },
  {
    q: 'Is bamboo fabric really antibacterial?',
    a: 'Yes. Bamboo contains a natural antimicrobial agent called "bamboo kun" that survives the manufacturing process. This means bamboo towels, sheets, and clothing naturally resist bacteria growth and odour — staying fresher between washes.',
  },
  {
    q: 'What sizes are your quilts available in?',
    a: 'Our quilts are available in Queen and King sizes depending on the product. Check individual product pages for specific size availability.',
  },
  {
    q: 'Do you ship internationally?',
    a: "We currently ship within Australia. International shipping may be available in the future — sign up to our newsletter to be the first to know.",
  },
  {
    q: "What's your return policy?",
    a: "If you're not completely happy with your purchase, you can return unused items in original packaging within 30 days for a full refund. Please contact us to arrange a return.",
  },
  {
    q: 'How long does shipping take?',
    a: 'Standard shipping within Australia takes 3–7 business days. We offer free shipping on orders over $99 AUD, and a flat rate of $9.95 for orders under that.',
  },
  {
    q: 'Are your products made in Australia?',
    a: 'Our products are sourced from trusted manufacturers and are assembled or finished with Australian quality standards in mind. We select every product personally and stand behind the quality.',
  },
  {
    q: 'Is bamboo really sustainable?',
    a: "Bamboo is one of the most sustainable raw materials available. It grows rapidly without pesticides, requires minimal water, regenerates from its roots, and absorbs more carbon than hardwood trees. Visit our Sustainability page to learn more.",
  },
];

function FAQItem({ q, a, isOpen, toggle }: { q: string; a: string; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-earth-200">
      <button
        onClick={toggle}
        className="w-full py-6 flex items-center justify-between text-left gap-4"
      >
        <h3 className="font-serif text-xl text-bamboo-900">{q}</h3>
        <ChevronDown
          size={20}
          className={`text-bamboo-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={1.5}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-bamboo-700 font-light leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="pt-32 pb-24 md:pb-32">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-bamboo-500 mb-4">Support</p>
          <h1 className="font-serif text-4xl md:text-5xl text-bamboo-900">Frequently Asked Questions</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
