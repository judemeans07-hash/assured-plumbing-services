import { motion } from 'framer-motion';
import { Award, Zap, Shield, FileText } from 'lucide-react';

export default function WhyUs() {
  const pillars = [
    {
      icon: Zap,
      title: 'Fast Local Dispatch',
      text: 'Based in Astoria, our dispatch team coordinates technicians across Queens so someone arrives promptly when you have a plumbing problem.',
    },
    {
      icon: Award,
      title: 'Experienced & Courteous Techs',
      text: 'Our plumbers are knowledgeable, respectful of your home, and take pride in clean work. We protect your floors, work with care, and clean up thoroughly before leaving.',
    },
    {
      icon: FileText,
      title: 'Transparent, Upfront Pricing',
      text: 'No hidden fees or surprise emergency surcharges. We provide clear, itemized estimates for your approval before starting any work, focused on quality workmanship.',
    },
    {
      icon: Shield,
      title: 'Modern Leak & Drain Diagnostics',
      text: 'We use professional inspection cameras and leak-detection tools to pinpoint blockages and hidden pipe issues quickly—saving you from unnecessary drywall or floor damage.',
    },
  ];

  return (
    <section id="standards" className="py-32 md:py-40 bg-[#0A101A] relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Bold Editorial Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-sky-400 block mb-4">
              Our Commitment
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-8 leading-tight">
              Straightforward plumbing you can depend on, day or night.
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Plumbing problems in NYC are stressful enough without dealing with late arrivals, surprise charges, or messy work. We built our company around prompt dispatch, honest communication, and doing the job right the first time.
            </p>
            <div className="p-6 rounded-lg bg-slate-900/90 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-mono text-white uppercase tracking-wider font-semibold">
                  Co-op & Building Friendly
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-normal">
                Need service in a managed co-op, condo, or commercial space? We regularly coordinate with building supers and management so service goes smoothly without unnecessary friction.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Grid of Pillars with Restrained Corners */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 100,
                    damping: 18,
                    delay: index * 0.1,
                  }}
                  className="p-8 rounded-xl bg-[#080E17] border border-white/10 hover:border-sky-500/30 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="h-10 w-10 rounded-lg bg-slate-900 border border-white/10 flex items-center justify-center text-sky-400 mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-white mb-3 tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {pillar.text}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500">
                      Standard #{index + 1}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}