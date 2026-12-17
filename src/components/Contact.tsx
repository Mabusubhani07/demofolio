import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [permission, setPermission] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${firstName} ${lastName}`.trim());
    const body = encodeURIComponent(`${message}\n\nFrom: ${firstName} ${lastName} (${email})`);
    window.open(`mailto:${PROFILE.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0E0E0E] text-white pt-10 md:pt-16 pb-20 md:pb-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative">
        {/* Giant Condensed Edge-to-Edge White "CONTACT" Typography */}
        <div className="select-none pointer-events-none leading-[0.82] overflow-hidden">
          <h2 className="font-display uppercase text-white text-center tracking-[-0.02em] text-[24vw] sm:text-[23vw] lg:text-[21vw] xl:text-[270px]">
            CONTACT
          </h2>
        </div>

        {/* Overlapping Slightly Tilted Crimson Red Form Card (signature video centerpiece!) */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -3.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: -3.2 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 -mt-16 sm:-mt-28 md:-mt-44 lg:-mt-52 ml-auto w-full lg:w-[80%] bg-[#D80000] text-white p-7 sm:p-10 md:p-14 shadow-[0_32px_70px_rgba(0,0,0,0.65)]"
        >
          <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-white/80 mb-8">
            REACH US
          </span>

          {submitted ? (
            <div className="py-12 flex flex-col items-start gap-4">
              <CheckCircle2 className="w-11 h-11 text-white" />
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Thanks for reaching out, {firstName}!
              </h3>
              <p className="text-white/90 text-sm sm:text-base max-w-lg leading-relaxed">
                Your email client was prepared to message{' '}
                <span className="underline font-semibold">{PROFILE.email}</span>. You can also
                connect directly on LinkedIn or GitHub below.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFirstName('');
                  setLastName('');
                  setEmail('');
                  setMessage('');
                  setPermission(false);
                }}
                className="mt-2 px-6 py-2.5 rounded-full bg-white text-[#D80000] text-sm font-bold hover:bg-[#111111] hover:text-white transition-colors"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12"
            >
              {/* Left Column: First Name, Last Name, Email, Checkbox */}
              <div className="md:col-span-6 flex flex-col gap-7">
                <div>
                  <label htmlFor="firstName" className="sr-only">
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-white placeholder:text-white/80 text-sm sm:text-base focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="sr-only">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-white placeholder:text-white/80 text-sm sm:text-base focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-white placeholder:text-white/80 text-sm sm:text-base focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <label className="mt-2 flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={permission}
                    onChange={(e) => setPermission(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded-sm accent-white cursor-pointer"
                  />
                  <span className="text-xs sm:text-[13px] text-white/90 leading-snug">
                    I give permission to contact me at this email address.
                  </span>
                </label>
              </div>

              {/* Right Column: Message Textarea + Submit + Note */}
              <div className="md:col-span-6 flex flex-col justify-between gap-7">
                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here"
                    className="w-full bg-transparent border-b border-white/40 pb-3 text-white placeholder:text-white/80 text-sm sm:text-base resize-none focus:outline-none focus:border-white transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <p className="text-[11px] text-white/75 leading-relaxed max-w-xs">
                    Or email directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="underline text-white font-medium"
                    >
                      {PROFILE.email}
                    </a>
                    . Open to AI/ML internships, full-stack projects &amp; collaborations.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-[#D80000] font-bold text-sm shadow-lg hover:bg-[#111111] hover:text-white transition-colors duration-200 shrink-0"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
