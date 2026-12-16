import { motion } from 'framer-motion';
import { Star, CheckCircle, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      quote:
        'Excellent service! While trying to replace a leaky cartridge in an old kitchen faucet, the faucet threw up the white flag and went down for the count. Found Assured Plumbing Services through an Internet search for small business plumbers local to the Monmouth County area. Not only were the reviews great, but they struck all of the key points: knowledgeable, responsive, professional, and fair price.',
      author: 'L.R.',
      label: 'Verified Customer',
      featured: true,
    },
    {
      quote:
        'Steve was very professional and I was able to get an appointment within 24 hours. Kitchen sink was clogged, he snaked it and it’s up and running again. Thank you Steve, great job. I would recommend him for your plumbing problems.',
      author: 'Debbie W.',
      label: 'Verified Customer',
      featured: false,
    },
    {
      quote:
        'Steve was great to work with. He was super conscientious and kept his work area neat and clean. I would absolutely recommend Assured Plumbing.',
      author: 'Dana M.',
      label: 'Verified Customer',
      featured: false,
    },
    {
      quote:
        'Steve with Assured Plumbing sets a high bar for customer service. He is highly courteous, professional, responsive, knowledgeable, and very reasonably priced. Not only will he be my go-to for all future plumbing work, but I will also happily recommend him to anyone in the area looking for a trustworthy plumber. Thank you Assured Plumbing for the wonderful experience, I look forward to working with you again!',
      author: 'Christopher H.',
      label: 'Verified Customer',
      featured: false,
    },
  ];

  return (
    <section id="reviews" className="py-32 md:py-40 bg-[#070D14] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400 block mb-3">
              Client Feedback
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Trusted by homeowners across Ocean Township & Monmouth County.
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/90 border border-white/10 px-5 py-3 rounded-lg shrink-0">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <span className="text-xs font-mono text-slate-300">4.9★ Rated (115 Google Reviews)</span>
          </div>
        </div>

        {/* 4-Item Responsive Testimonial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                type: 'spring',
                stiffness: 100,
                damping: 18,
                delay: idx * 0.1,
              }}
              className={`p-8 rounded-xl border flex flex-col justify-between relative ${
                rev.featured
                  ? 'bg-gradient-to-b from-slate-900 to-[#0A121E] border-sky-500/40 shadow-xl shadow-sky-500/5'
                  : 'bg-[#080E18] border-white/10'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-slate-600" />
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-8 italic">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">
                      {rev.author}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">{rev.label}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40">
                    <CheckCircle className="w-3 h-3" />
                    <span>Verified Customer</span>
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}