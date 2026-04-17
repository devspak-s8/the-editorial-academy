import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Sparkles, ChevronLeft, Lock, Check, X, ShieldCheck, Wallet, MessageSquare, Send } from "lucide-react";
import { TRACKS } from "../constants";

const InquiryModal = ({ isOpen, onClose, track }: { isOpen: boolean; onClose: () => void; track: any }) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="relative bg-white w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl p-8 space-y-8"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-on-surface-variant/40 hover:text-primary transition-colors">
          <X size={20} />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mb-4">
                <MessageSquare size={24} />
              </div>
              <h3 className="text-2xl font-bold text-primary tracking-tight">Consult with a Mentor</h3>
              <p className="text-on-surface-variant text-sm">Have questions about the <span className="font-bold">{track.title}</span> curriculum? We're here to help.</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant px-1">Full Name</label>
                <input required type="text" className="w-full bg-surface-dim border border-outline-variant/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Enter your name" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant px-1">Email Address</label>
                <input required type="email" className="w-full bg-surface-dim border border-outline-variant/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Enter your email" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant px-1">Your Inquiry</label>
                <textarea required rows={4} className="w-full bg-surface-dim border border-outline-variant/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none" placeholder="What would you like to know?" />
              </div>
              <button type="submit" className="w-full bg-secondary text-white py-4 rounded-xl font-bold text-sm shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 mt-4">
                Send Inquiry <Send size={16} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-12 space-y-6">
            <div className="w-20 h-20 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={40} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-primary">Message Received</h3>
              <p className="text-on-surface-variant text-sm max-w-[240px] mx-auto leading-relaxed">A specialized mentor will respond to your <span className="font-bold">{track.title}</span> inquiry within 24 hours.</p>
            </div>
            <button onClick={onClose} className="px-8 py-3 bg-primary text-white rounded-full font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform">
              Close
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const PaymentModal = ({ isOpen, onClose, track }: { isOpen: boolean; onClose: () => void; track: any }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-primary/40 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-white w-full max-w-2xl rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-primary/20 hover:text-primary transition-colors z-10">
          <X size={24} />
        </button>

        <div className="md:w-5/12 bg-primary p-12 text-white space-y-8 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Elite Enrollment</span>
            <h3 className="text-3xl font-bold leading-tight">Unlock Your Legacy</h3>
            <p className="text-white/60 text-sm">{track.title}</p>
          </div>
          <div className="space-y-4 border-t border-white/10 pt-8">
            <div className="flex items-center gap-3 text-sm">
              <ShieldCheck className="text-secondary" size={20} />
              <span className="text-white/80">Secure SSL Encrypted</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Wallet className="text-secondary" size={20} />
              <span className="text-white/80">Instant Stage Access</span>
            </div>
          </div>
        </div>

        <div className="md:w-7/12 p-12 space-y-10">
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Choose Enrollment Plan</h4>
            
            <div className="space-y-4 text-left">
              {/* One Time Card */}
              <label className="block cursor-pointer group">
                <input type="radio" name="plan" className="peer hidden" defaultChecked />
                <div className="p-6 rounded-2xl border-2 border-outline-variant/10 peer-checked:border-primary peer-checked:bg-surface-dim transition-all group-hover:bg-surface-dim">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="font-bold text-primary">Full Track Mastery</p>
                      <p className="text-xs text-on-surface-variant/60">One-time payment • Lifetime access</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">{track.oneTimePrice}</p>
                      <p className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none">{track.oneTimeDiscount}</p>
                    </div>
                  </div>
                </div>
              </label>

              {/* Installment Card */}
              {track.installments && (
                <label className="block cursor-pointer group">
                  <input type="radio" name="plan" className="peer hidden" />
                  <div className="p-6 rounded-2xl border-2 border-outline-variant/10 peer-checked:border-primary peer-checked:bg-surface-dim transition-all group-hover:bg-surface-dim">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="font-bold text-primary">Installment Plan</p>
                        <p className="text-xs text-on-surface-variant/60">{track.installments.months} Months Duration</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">{track.installments.amount}</p>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest leading-none">Monthly</p>
                      </div>
                    </div>
                  </div>
                </label>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <button className="w-full bg-primary text-white py-5 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-xl flex items-center justify-center gap-2">
              Proceed to Secure Checkout <ArrowRight size={20} />
            </button>
            <div className="flex justify-center gap-6 opacity-30 grayscale saturate-0">
               <span className="text-[10px] font-bold uppercase">Stripe</span>
               <span className="text-[10px] font-bold uppercase">PayPal</span>
               <span className="text-[10px] font-bold uppercase">Paystack</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const Curriculum = () => {
  const { trackId } = useParams<{ trackId: string }>();
  const navigate = useNavigate();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const currentTrackId = (trackId && TRACKS[trackId]) ? trackId : "uiux";
  const currentTrack = TRACKS[currentTrackId as keyof typeof TRACKS];

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [trackId]);

  return (
    <div className="min-h-screen pt-32 pb-24">
      <AnimatePresence>
        {isPaymentOpen && (
          <PaymentModal 
            isOpen={isPaymentOpen} 
            onClose={() => setIsPaymentOpen(false)} 
            track={currentTrack} 
          />
        )}
        {isInquiryOpen && (
          <InquiryModal 
            isOpen={isInquiryOpen} 
            onClose={() => setIsInquiryOpen(false)} 
            track={currentTrack} 
          />
        )}
      </AnimatePresence>

      <section className="bg-surface-dim py-32" id="curriculum">
        <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-24">
          <Link to="/tracks" className="inline-flex items-center gap-2 text-on-surface-variant hover:text-secondary mb-12 group transition-colors">
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-bold uppercase tracking-widest">Back to Tracks</span>
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-16">
              <div className="space-y-6">
                <span className="inline-block px-4 py-1 bg-white text-primary text-xs font-bold rounded-full uppercase tracking-widest shadow-sm border border-outline-variant/10">
                  Course Architecture
                </span>
                <h1 className="text-5xl md:text-6xl text-primary leading-tight font-bold tracking-tight">
                  {currentTrack.title}
                </h1>
                <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
                  {currentTrack.description}
                </p>
              </div>

              <div className="space-y-16">
                {currentTrack.stages.map((stage, sIdx) => {
                  const isLocked = sIdx > 0; // Lock everything after first stage
                  
                  return (
                    <div key={stage.id} className={`relative pl-8 before:absolute before:left-0 before:top-4 before:bottom-0 before:w-px before:bg-outline-variant/30 ${isLocked ? "opacity-60 cursor-not-allowed" : ""}`}>
                      <div className={`absolute left-[-4px] top-4 w-2 h-2 rounded-full ${isLocked ? "bg-on-surface-variant/30" : "bg-primary"} ring-4 ring-surface-dim`} />
                      
                      <div className="flex justify-between items-start mb-8">
                        <div className="space-y-4">
                          <h3 className={`text-3xl font-bold ${isLocked ? "text-on-surface-variant/50" : "text-primary"}`}>
                            {stage.title}
                          </h3>
                          {!isLocked && (
                            <p className="text-on-surface-variant text-base leading-relaxed">
                              {stage.description}
                            </p>
                          )}
                        </div>
                        {isLocked && (
                          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 rounded-full border border-primary/10 text-primary">
                            <Lock size={14} />
                            <span className="text-[10px] font-bold uppercase tracking-widest">Locked Content</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-4 relative">
                        {stage.courses.map((course, idx) => (
                          <motion.div 
                            key={idx}
                            whileHover={!isLocked ? { x: 4 } : {}}
                            className={`bg-white p-6 rounded-xl shadow-sm transition-all flex items-center justify-between group ${isLocked ? "bg-white/50 grayscale pointer-events-none" : "hover:shadow-md cursor-pointer"}`}
                          >
                            <div className="flex items-center gap-6">
                              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 ${isLocked ? "bg-on-surface-variant/10 text-on-surface-variant/40" : "bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white"}`}>
                                {isLocked ? <Lock size={20} /> : course.icon}
                              </div>
                              <div>
                                <h4 className={`font-sans font-bold text-lg ${isLocked ? "text-on-surface-variant/40" : "text-primary"}`}>{course.title}</h4>
                                <p className="text-sm text-on-surface-variant mb-1">{course.meta}</p>
                              </div>
                            </div>
                            {!isLocked && <ArrowRight className="text-outline-variant group-hover:text-primary group-hover:translate-x-1 transition-all" size={20} />}
                          </motion.div>
                        ))}

                        {isLocked && (
                          <div className="absolute inset-x-0 bottom-0 top-0 flex flex-col sm:flex-row items-center justify-center gap-4 backdrop-blur-[2px] bg-white/5 rounded-2xl group-hover:bg-white/10 transition-colors">
                            <button 
                              onClick={() => setIsPaymentOpen(true)}
                              className="bg-primary text-white px-6 py-3 rounded-lg font-bold text-xs shadow-lg hover:scale-105 transition-transform flex items-center gap-2 pointer-events-auto"
                            >
                              Pay to Continue <Sparkles size={14} className="text-secondary" />
                            </button>
                            <button 
                              onClick={() => setIsInquiryOpen(true)}
                              className="bg-white text-primary border border-primary/10 px-6 py-3 rounded-lg font-bold text-xs shadow-sm hover:bg-surface-dim hover:scale-105 transition-all flex items-center gap-2 pointer-events-auto"
                            >
                              Ask a Question <MessageSquare size={14} className="text-secondary" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="lg:col-span-4 self-start sticky top-28 space-y-8">
              {/* Price Card */}
              <div className="bg-primary text-white p-8 rounded-xl shadow-lg space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Sparkles size={120} />
                </div>
                <div className="relative z-10 space-y-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/60 text-center">Standard Enrollment</p>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-secondary text-center leading-none">Recommended</p>
                    <h4 className="text-4xl font-bold text-center">{currentTrack.oneTimePrice}</h4>
                    <p className="text-white/60 text-[10px] font-bold text-center underline italic decoration-secondary">{currentTrack.oneTimeDiscount} Included</p>
                  </div>
                  
                  <div className="pt-4 space-y-2 border-t border-white/10">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-white/60">One-time Payment</span>
                      <span className="font-bold">{currentTrack.oneTimePrice}</span>
                    </div>
                    {currentTrack.installments && (
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-white/60">Installment ({currentTrack.installments.months} mos)</span>
                        <span className="font-bold">{currentTrack.installments.amount}/mo</span>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => setIsPaymentOpen(true)}
                    className="w-full bg-white text-primary py-4 rounded-md font-bold text-sm hover:scale-[1.02] transition-transform shadow-xl"
                  >
                    Pay to Unlock Track
                  </button>
                  
                  <p className="text-[10px] text-center opacity-40">
                    Secure checkout powered by Stripe.
                  </p>
                </div>
              </div>

              {/* Switch Tracks */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/10">
                <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-6 flex items-center gap-2">
                 Explore Departments
                </h4>
                <div className="space-y-2">
                  {(Object.keys(TRACKS) as Array<keyof typeof TRACKS>).map((key) => (
                    <button
                      key={key}
                      onClick={() => navigate(`/curriculum/${key}`)}
                      className={`w-full text-left px-5 py-3 rounded-lg text-sm font-bold transition-all ${
                        currentTrackId === key 
                          ? "bg-primary text-white" 
                          : "bg-surface-dim text-on-surface-variant hover:bg-outline-variant/15"
                      }`}
                    >
                      {TRACKS[key].title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Benefits Box */}
              <div className="bg-secondary/5 border border-secondary/20 p-8 rounded-2xl space-y-4">
                <h5 className="text-sm font-bold text-primary">Mastery Benefits</h5>
                <ul className="space-y-3">
                  {currentTrack.outcomes.map(o => (
                    <li key={o} className="flex items-center gap-2 text-xs text-on-surface-variant">
                      <Check size={14} className="text-secondary" /> {o} Guaranteed
                    </li>
                  ))}
                  <li className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <Check size={14} className="text-secondary" /> Lifetime Community Access
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
