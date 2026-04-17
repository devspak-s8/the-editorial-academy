import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Palette, Code, Database, Sparkles, CheckCircle2, Check, X, CreditCard, BarChart3, Filter, Briefcase, GraduationCap, LayoutGrid } from "lucide-react";
import { TRACKS } from "../constants";

export const Tracks = () => {
  const [activeDiscipline, setActiveDiscipline] = useState<string>("All");
  const [activeOutcome, setActiveOutcome] = useState<string>("All");

  const disciplines = ["All", "Design", "Engineering", "Data"];
  const outcomes = ["All", "Internship", "Placement", "Portfolio"];

  const filteredTracks = useMemo(() => {
    return (Object.keys(TRACKS) as Array<keyof typeof TRACKS>).filter(key => {
      const track = TRACKS[key];
      const matchesDiscipline = activeDiscipline === "All" || track.discipline === activeDiscipline;
      const matchesOutcome = activeOutcome === "All" || track.outcomes.includes(activeOutcome as any);
      return matchesDiscipline && matchesOutcome;
    });
  }, [activeDiscipline, activeOutcome]);

  const comparisonFeatures = [
    { name: "Live Mentorship", uiux: true, frontend: true, backend: true, datascience: true, brand: true, fullstack: true },
    { name: "Capstone Project", uiux: true, frontend: true, backend: true, datascience: true, brand: true, fullstack: true },
    { name: "Weekly Code Reviews", uiux: false, frontend: true, backend: true, datascience: true, brand: false, fullstack: true },
    { name: "Design Critique Sessions", uiux: true, frontend: false, backend: false, datascience: false, brand: true, fullstack: false },
    { name: "Interview Prep", uiux: true, frontend: true, backend: true, datascience: true, brand: true, fullstack: true },
    { name: "Certificate", uiux: true, frontend: true, backend: true, datascience: true, brand: true, fullstack: true },
    { name: "Industry Internship", uiux: false, frontend: true, backend: true, datascience: true, brand: false, fullstack: true },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-background">
      {/* Header */}
      <section className="px-8 md:px-12 lg:px-24 max-w-7xl mx-auto mb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1 bg-primary/5 text-primary text-xs font-bold rounded-full uppercase tracking-widest"
          >
            Scholarship & Mastery
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl text-primary font-bold tracking-tight"
          >
            Our Academic <span className="font-editorial-italic italic">Departments</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-on-surface-variant text-lg leading-relaxed"
          >
            Filter by discipline or career objective to find the path that aligns with your professional legacy.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-8 md:px-12 lg:px-24 max-w-7xl mx-auto mb-20">
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center bg-surface-dim/50 p-6 rounded-3xl border border-outline-variant/10 backdrop-blur-sm">
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              <LayoutGrid size={14} /> Discipline
            </span>
            <div className="flex flex-wrap gap-2">
              {disciplines.map(d => (
                <button
                  key={d}
                  onClick={() => setActiveDiscipline(d)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeDiscipline === d 
                      ? "bg-primary text-white border-primary" 
                      : "bg-white text-primary border-outline-variant/10 hover:bg-surface-dim"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-outline-variant/20" />

          <div className="flex flex-col gap-3 w-full md:w-auto">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant flex items-center gap-2">
              <Briefcase size={14} /> Career Outcome
            </span>
            <div className="flex flex-wrap gap-2">
              {outcomes.map(o => (
                <button
                  key={o}
                  onClick={() => setActiveOutcome(o)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                    activeOutcome === o 
                      ? "bg-secondary text-primary border-secondary" 
                      : "bg-white text-primary border-outline-variant/10 hover:bg-surface-dim"
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Track Listing */}
      <section className="px-8 md:px-12 lg:px-24 max-w-7xl mx-auto space-y-32 min-h-[400px]">
        <AnimatePresence mode="wait">
          {filteredTracks.length > 0 ? (
            <div className="space-y-32">
              {filteredTracks.map((key, idx) => {
                const track = TRACKS[key];
                const isEven = idx % 2 === 0;
                
                return (
                  <motion.div 
                    key={key}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center ${isEven ? "" : "lg:flex-row-reverse"}`}
                  >
                    <div className={`lg:col-span-6 space-y-10 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
                            {track.discipline === 'Design' ? <Palette size={32} /> : track.discipline === 'Engineering' ? <Code size={32} /> : <BarChart3 size={32} />}
                          </div>
                          <div>
                            <h2 className="text-3xl font-bold text-primary">{track.title}</h2>
                            <div className="flex flex-wrap gap-2 text-xs font-bold text-on-surface-variant/60">
                              <span>{track.price.ngn}</span>
                              <span>•</span>
                              <span>{track.price.usd}</span>
                              <span>•</span>
                              <span>{track.price.eur}</span>
                              <span>•</span>
                              <span>{track.price.gbp}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="bg-surface-dim/50 p-6 rounded-2xl border border-outline-variant/10 space-y-6">
                          <div className="flex justify-between items-end">
                            <div className="space-y-1">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">One-Time Payment</p>
                              <div className="flex items-center gap-3">
                                <span className="text-2xl font-bold text-primary">{track.oneTimePrice}</span>
                                <span className="text-xs font-bold px-2 py-0.5 bg-secondary/10 text-secondary rounded-full">{track.oneTimeDiscount}</span>
                              </div>
                              <p className="text-[10px] text-on-surface-variant/60">Standard: <span className="line-through">{track.price.ngn}</span></p>
                            </div>
                            <div className="text-right hidden sm:block">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Global Reach</p>
                              <p className="text-xs font-bold text-primary/40">{track.price.usd} / {track.price.eur} / {track.price.gbp}</p>
                            </div>
                          </div>

                          {track.installments && (
                            <div className="pt-6 border-t border-outline-variant/10 flex justify-between items-center">
                              <div className="space-y-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Installment Plan</p>
                                <p className="text-lg font-bold text-primary">{track.installments.amount} <span className="text-sm font-medium text-on-surface-variant italic">/ per month</span></p>
                                <p className="text-[10px] text-on-surface-variant/60">Total Duration: {track.installments.months} Months</p>
                              </div>
                              <CreditCard size={24} className="text-secondary opacity-40" />
                            </div>
                          )}
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {track.outcomes.map(o => (
                            <div key={o} className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary/10 rounded-lg text-[10px] font-extrabold text-secondary uppercase tracking-widest">
                              {o}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-on-surface-variant text-lg leading-relaxed">
                        {track.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                        {[
                          "1-on-1 Mentorship",
                          "Real-world Projects",
                          "Global Network",
                          "Stage Locking"
                        ].map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-on-surface-variant list-none font-medium">
                            <CheckCircle2 size={18} className="text-secondary opacity-70" />
                            {feature}
                          </li>
                        ))}
                      </div>

                      <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <Link 
                          to={`/curriculum/${key}`} 
                          className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-md font-bold hover:scale-[1.02] transition-transform shadow-lg text-center"
                        >
                          View Full Syllabus
                        </Link>
                        <Link 
                          to={`/curriculum/${key}`} 
                          className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all text-sm group"
                        >
                          Department Overview <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                      <div className="aspect-[16/10] bg-surface-dim rounded-3xl overflow-hidden shadow-2xl relative group border border-outline-variant/10">
                        <img 
                          src={track.image} 
                          alt={track.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-60"></div>
                        <div className="absolute top-6 right-6">
                          <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-white text-[10px] font-bold uppercase tracking-widest border border-white/20">
                            {track.discipline}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-4"
            >
              <div className="w-16 h-16 bg-surface-dim rounded-full flex items-center justify-center text-on-surface-variant/30">
                <Filter size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary">No tracks match your criteria</h3>
              <p className="text-on-surface-variant">Try adjusting your filters to explore our departments.</p>
              <button 
                onClick={() => { setActiveDiscipline("All"); setActiveOutcome("All"); }}
                className="text-secondary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Comparison Table Section */}
      <section className="px-8 md:px-12 lg:px-24 max-w-7xl mx-auto py-32 mt-32 border-t border-outline-variant/10">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl text-primary font-bold tracking-tight text-center">Compare our <span className="font-editorial-italic italic">Tracks</span></h2>
          <p className="text-on-surface-variant">Find the discipline that aligns with your professional goals.</p>
        </div>
        
        <div className="overflow-x-auto rounded-3xl border border-outline-variant/10 bg-white shadow-sm scrollbar-hide">
          <table className="w-full border-collapse text-left min-w-[800px]">
            <thead>
              <tr className="bg-surface-dim border-b border-outline-variant/10">
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary">Features</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">UI/UX</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">Frontend</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">Backend</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">Data Sci</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">Brand</th>
                <th className="p-6 text-xs font-bold uppercase tracking-widest text-primary text-center">Fullstack</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {comparisonFeatures.map((feature, i) => (
                <tr key={i} className="hover:bg-surface-dim/50 transition-colors">
                  <td className="p-6 text-sm font-medium text-primary">{feature.name}</td>
                  <td className="p-6 text-center">{feature.uiux ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                  <td className="p-6 text-center">{feature.frontend ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                  <td className="p-6 text-center">{feature.backend ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                  <td className="p-6 text-center">{feature.datascience ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                  <td className="p-6 text-center">{(feature as any).brand ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                  <td className="p-6 text-center">{(feature as any).fullstack ? <Check className="mx-auto text-secondary" size={18} /> : <X className="mx-auto text-on-surface-variant/20" size={18} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Perks Section */}
      <section className="px-8 md:px-12 lg:px-24 pb-32">
        <div className="max-w-7xl mx-auto bg-primary text-white p-12 md:p-24 rounded-[3rem] relative overflow-hidden text-center space-y-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2"></div>
          
          <div className="space-y-6 relative z-10">
            <h2 className="text-4xl md:text-5xl font-serif italic">The Excellence Standard</h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">Investment in your future is the highest yield transaction you can make. Secured outcomes, verified mentors.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="space-y-4">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Sparkles size={28} className="text-secondary" />
              </div>
              <h4 className="text-xl font-bold">Elite Content</h4>
              <p className="text-white/40 text-sm">Curriculum updated monthly to reflect the extreme cutting edge of your chosen discipline.</p>
            </div>
            <div className="space-y-4">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <GraduationCap size={28} className="text-secondary" />
              </div>
              <h4 className="text-xl font-bold">Verified Degrees</h4>
              <p className="text-white/40 text-sm">Our certificates are blockchain-verified and recognized by global industry hiring partners.</p>
            </div>
            <div className="space-y-4">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Palette size={28} className="text-secondary" />
              </div>
              <h4 className="text-xl font-bold">Product Mindset</h4>
              <p className="text-white/40 text-sm">We don't build projects; we build products. Learn the full lifecycle of software production.</p>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="px-8 md:px-12 lg:px-24 max-w-7xl mx-auto pb-32">
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl text-primary font-bold tracking-tight">Standard <span className="font-editorial-italic italic">Inquiries</span></h2>
            <p className="text-on-surface-variant">Common questions about enrollment, payment, and academic progression.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "How do the installment plans work?",
                a: "Mastery track enrollment can be split into monthly installments. This provides flexible access to the curriculum while maintaining a manageable financial commitment. You gain access to stage milestones as you complete your scheduled payments."
              },
              {
                q: "What is the 'Stage Locking' mechanism?",
                a: "To ensure academic integrity, we use a progressive unlock system. Students must demonstrate mastery in Stage I (Foundations) before unlocking technical Stages. This ensures everyone entering advanced modules has the prerequisite rigor to succeed."
              },
              {
                q: "How are career outcomes guaranteed?",
                a: "Students who complete their designated Track with a 90% completion rate and a verified portfolio are automatically entered into our 'Elite Placement' program, providing direct links to industry internships and job placements."
              },
              {
                q: "Are the one-time payment discounts permanent?",
                a: "Yes. The scholarship discounts (10-15%) are standard incentives for students who choose to commit fully to their professional path upfront, reducing administrative overhead and securing their legacy immediately."
              },
              {
                q: "Can I switch disciplines after enrolling?",
                a: "We allow a Grace Period of 14 days within Stage I. If you discover another department (e.g., Switching from Design to Engineering) fits your goals better, a mentor-assisted migration can be facilitated."
              }
            ].map((faq, idx) => (
              <FAQItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-outline-variant/10 rounded-2xl overflow-hidden bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-surface-dim transition-colors"
      >
        <span className="font-bold text-primary">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-secondary"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-6 text-on-surface-variant text-sm leading-relaxed border-t border-outline-variant/5 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
