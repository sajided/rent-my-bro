'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle } from 'lucide-react';

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Basic client-side validation
    if (!data.noCreep) {
      setError('You must agree to the No-Creep policy.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Something went wrong');
      }

      setSuccess(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send request.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <section id="booking" className="py-20 bg-neutral-900 text-white min-h-[50vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 max-w-md mx-auto bg-neutral-800 border border-neutral-700 rounded-lg"
        >
          <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          <h3 className="text-2xl font-bold mb-4">Request Received</h3>
          <p className="text-neutral-300">
            We will stalk your Instagram and email you back if you are cool.
            <br /><br />
            (Check your spam folder just in case).
          </p>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-black text-white">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Acquire The Asset</h2>
          <p className="text-neutral-400">Limited availability. Serious inquiries only.</p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6 bg-neutral-900 p-8 border border-neutral-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm uppercase tracking-wider text-neutral-500 font-bold">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-neutral-800 border border-neutral-700 p-3 text-white focus:outline-none focus:border-white transition-colors"
                placeholder="Jane Doe"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="handle" className="text-sm uppercase tracking-wider text-neutral-500 font-bold">Instagram Handle</label>
              <input
                type="text"
                id="handle"
                name="handle"
                required
                className="w-full bg-neutral-800 border border-neutral-700 p-3 text-white focus:outline-none focus:border-white transition-colors"
                placeholder="@jane_doe"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm uppercase tracking-wider text-neutral-500 font-bold">Requested Date</label>
              <input
                type="datetime-local"
                id="date"
                name="date"
                required
                className="w-full bg-neutral-800 border border-neutral-700 p-3 text-white focus:outline-none focus:border-white transition-colors [color-scheme:dark]"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="package" className="text-sm uppercase tracking-wider text-neutral-500 font-bold">Package</label>
              <select
                id="package"
                name="package"
                required
                className="w-full bg-neutral-800 border border-neutral-700 p-3 text-white focus:outline-none focus:border-white transition-colors"
              >
                <option value="coffee">Coffee Vent (1hr)</option>
                <option value="fake_boyfriend">Fake Boyfriend (Event)</option>
                <option value="ig_photographer">IG Photographer (2hr)</option>
                <option value="furniture_assembly">Heavy Lifting (Hourly)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="pitch" className="text-sm uppercase tracking-wider text-neutral-500 font-bold">Why do you deserve him?</label>
            <textarea
              id="pitch"
              name="pitch"
              required
              rows={4}
              className="w-full bg-neutral-800 border border-neutral-700 p-3 text-white focus:outline-none focus:border-white transition-colors"
              placeholder="Sell yourself. Be funny."
            />
          </div>

          <div className="flex items-start gap-3 p-4 bg-neutral-800 border border-neutral-700">
            <input
              type="checkbox"
              id="noCreep"
              name="noCreep"
              required
              className="mt-1 w-4 h-4 accent-white bg-neutral-700 border-neutral-600 rounded"
            />
            <label htmlFor="noCreep" className="text-sm text-neutral-400">
              <span className="font-bold text-white">Safety Check:</span> I understand this is strictly platonic and public. I am not a serial killer.
            </label>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="text-red-400 text-sm text-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" />
                Sending...
              </>
            ) : (
              <>
                Submit Application <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
