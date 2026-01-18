'use client';

import { motion } from 'framer-motion';
import { Check, AlertTriangle, Star } from 'lucide-react';

const specs = {
  modelName: 'Nahin',
  modelYear: '2005',
  height: '5\'9" (3.5 Pizza Boxes)',
  origin: 'Jashore',
  condition: 'Fresh - Good',
};

const skills = [
  'Jar Opening: Elite',
  'Spider Removal: Certified',
  'Pretending to listen: 8/10',
  'Furniture Assembly: Without instructions',
  'clicks photos: 9/10',
];

const bugs = [
  'Sings off-key in the shower',
  'Takes 40 mins to order food',
  'Will steal your fries',
  'gonna talk about Philosophy'
];

const testimonials = [
  {
    text: "He didn't embarrass me at my cousin's wedding. 5 stars.",
    author: "Sarah J.",
  },
  {
    text: "Actually tall. Not 'Tinder tall'.",
    author: "Emily R.",
  },
  {
    text: "Ate all my snacks but fixed my WiFi.",
    author: "Jessica T.",
  },
];

export default function SpecSheet() {
  return (
    <section className="py-20 bg-neutral-900 text-neutral-100">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Technical Specifications</h2>
          <div className="w-20 h-1 bg-white mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto mb-20">
          {/* Hardware Stats */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-neutral-800 p-8 border border-neutral-700"
          >
            <h3 className="text-xl font-bold mb-6 uppercase tracking-wider text-neutral-400">Hardware</h3>
            <div className="space-y-4">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-neutral-700 pb-2">
                  <span className="capitalize text-neutral-400">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                  <span className="font-mono font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Software & Bugs */}
          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="space-y-8"
          >
            <div className="bg-neutral-800 p-8 border border-neutral-700">
              <h3 className="text-xl font-bold mb-6 uppercase tracking-wider text-emerald-400">Installed Features</h3>
              <ul className="space-y-3">
                {skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-neutral-800 p-8 border border-neutral-700">
              <h3 className="text-xl font-bold mb-6 uppercase tracking-wider text-amber-400">Known Issues</h3>
              <ul className="space-y-3">
                {bugs.map((bug, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <span>{bug}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Testimonials */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center text-xl font-bold mb-10 uppercase tracking-wider text-neutral-400">User Reviews</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-neutral-800 p-6 border border-neutral-700 relative"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="italic text-neutral-300 mb-4">"{t.text}"</p>
                <p className="text-sm font-bold text-white">— {t.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
