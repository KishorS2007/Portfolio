import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Code2, Send, CheckCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PERSONAL } from '../lib/constants';

const CONTACT_LINKS = [
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    color: '#3b82f6',
  },
  {
    icon: <FaLinkedin size={20} />,
    label: 'LinkedIn',
    value: 'kishor-in',
    href: PERSONAL.linkedin,
    color: '#0077b5',
  },
  {
    icon: <FaGithub size={20} />,
    label: 'GitHub',
    value: 'KishorS2007',
    href: PERSONAL.github,
    color: '#e2e8f0',
  },
  {
    icon: <Code2 size={20} />,
    label: 'LeetCode',
    value: 'kishor-s',
    href: PERSONAL.leetcode,
    color: '#fbbf24',
  },
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: PERSONAL.phone,
    href: `tel:${PERSONAL.phone}`,
    color: '#10b981',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '83a20c11-6797-4c51-9bdd-2d3bdabd85b2',
          name: form.name,
          email: form.email,
          subject: form.subject || `Portfolio Contact from ${form.name}`,
          message: form.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSent(true);
      } else {
        console.error('Form submission failed', result);
        alert('Something went wrong. Please try again or reach out via email directly.');
      }
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Something went wrong. Please try again or reach out via email directly.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-28 md:py-32 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(99,102,241,0.06) 0%, transparent 60%)',
      }}
    >
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3 block">
            07 / Contact
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
            Open to internships, collaborations, and exciting backend engineering opportunities.
            Let's build something great together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="font-display text-xl font-bold text-white mb-8">
              Reach out through any channel
            </h3>

            {CONTACT_LINKS.map(({ icon, label, value, href, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 glass glass-hover rounded-xl p-4 group transition-all duration-300"
                style={{ border: `1px solid ${color}15` }}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{
                  x: 6,
                  borderColor: `${color}40`,
                  boxShadow: `0 8px 30px ${color}15`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                >
                  {icon}
                </div>
                <div>
                  <div className="text-xs text-slate-500 mb-0.5">{label}</div>
                  <div className="text-white font-medium text-sm">{value}</div>
                </div>
                <div
                  className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color }}
                >
                  →
                </div>
              </motion.a>
            ))}

            {/* Availability badge */}
            <motion.div
              className="glass rounded-xl p-5 mt-6"
              style={{ border: '1px solid rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.04)' }}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-60" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Available for opportunities</div>
                  <div className="text-slate-500 text-xs mt-0.5">
                    Seeking internships & backend engineering roles
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {/* Holographic border wrapper */}
            <div className="relative p-px rounded-2xl overflow-hidden">
              <div className="absolute inset-0 holo-border opacity-50 rounded-2xl" />
              <div
                className="relative glass rounded-2xl p-8"
                style={{ background: 'rgba(8,8,16,0.9)' }}
              >
                {sent ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-64 gap-4 text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5 }}
                    >
                      <CheckCircle size={56} className="text-emerald-400" />
                    </motion.div>
                    <div>
                      <h4 className="font-display text-xl font-bold text-white mb-2">Message Sent!</h4>
                      <p className="text-slate-500 text-sm">
                        Thanks for reaching out. I'll get back to you within 24 hours.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display text-xl font-bold text-white mb-8">Send a Message</h3>

                    {/* Name + Email row */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { name: 'name', placeholder: 'Your Name', type: 'text', label: 'Your name' },
                        { name: 'email', placeholder: 'Your Email', type: 'email', label: 'Your email address' },
                      ].map(({ name, placeholder, type, label }) => (
                        <motion.div
                          key={name}
                          initial={{ opacity: 0, y: 10 }}
                          animate={inView ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.4 }}
                        >
                          <label htmlFor={`contact-${name}`} className="sr-only">{label}</label>
                          <input
                            id={`contact-${name}`}
                            type={type}
                            name={name}
                            value={form[name]}
                            onChange={handleChange}
                            placeholder={placeholder}
                            required
                            className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 border border-white/5 bg-transparent transition-all duration-200"
                          />
                        </motion.div>
                      ))}
                    </div>

                    {/* Subject */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 }}
                    >
                      <label htmlFor="contact-subject" className="sr-only">Subject</label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Subject (e.g. Internship Opportunity)"
                        className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 border border-white/5 bg-transparent transition-all duration-200"
                      />
                    </motion.div>

                    {/* Message */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.6 }}
                    >
                      <label htmlFor="contact-message" className="sr-only">Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Your message..."
                        required
                        rows={5}
                        className="w-full glass rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 border border-white/5 bg-transparent transition-all duration-200 resize-none"
                      />
                    </motion.div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={sending}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-white transition-all duration-300 disabled:opacity-60"
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        boxShadow: '0 0 30px rgba(99,102,241,0.3)',
                      }}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {sending ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </motion.button>

                    <p className="text-center text-xs text-slate-600">
                      Or reach out directly at{' '}
                      <a
                        href={`mailto:${PERSONAL.email}`}
                        className="text-blue-400 hover:underline"
                      >
                        {PERSONAL.email}
                      </a>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
