import { motion } from 'framer-motion';
import { Star, CheckCircle, Quote, Tag } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      quote:
        'It was a great experience for plumbing services. The technician arrived right on time, was extremely professional, and took the time to clearly explain what was causing the issue and how they planned to fix it. Their work was quick, clean, and meticulous—they even wore shoe covers and left the work area completely spotless when they were done.',
      author: 'Jasleen K.',
      location: 'New York, NY',
      service: 'Drain cleaning',
      priceAssessment: 'Great',
      featured: true,
    },
    {
      quote:
        'Exceptional service. The men came right on time to help resolve the toilet plumbing issue. Managed to fix the problem with no mess, in a reasonable amount of time, and went above and beyond to ensure I had the most affordable price for the job.',
      author: 'Emillio T.',
      location: 'New York, NY',
      service: 'Toilet repair',
      priceAssessment: 'Great',
      featured: false,
    },
    {
      quote:
        'Great plumbing company. They helped unclog my toilet that gave me a lot of problems. They answer and see you within the same day you call. I will contact them again definitely if needed.',
      author: 'Miyo A.',
      location: 'New York, NY',
      service: 'Toilet repair',
      priceAssessment: 'Great',
      featured: false,
    },
    {
      quote:
        'This is a great company. I used them for a water heater installation; they were very professional, neat, affordable, and answered all questions I asked of them. I would definitely recommend using this company for all your plumbing needs.',
      author: 'Resa G.',
      location: 'New York, NY',
      service: 'Water heater installation',
      priceAssessment: 'Great',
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
              Trusted by New Yorkers across the city.
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-slate-900/90 border border-white/10 px-5 py-3 rounded-lg shrink-0">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="h-4 w-[1px] bg-white/20" />
            <span className="text-xs font-mono text-slate-300">5.0 Star Rated Service</span>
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

              <div className="pt-6 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">
                      {rev.author}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">{rev.location}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/40">
                    <Tag className="w-3 h-3" />
                    <span>Price Review: {rev.priceAssessment}</span>
                  </span>
                </div>

                <div className="flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-sky-400 bg-sky-950/60 px-2.5 py-1 rounded border border-sky-800/40 font-mono">
                    <CheckCircle className="w-3 h-3 shrink-0" />
                    <span>Service: {rev.service}</span>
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