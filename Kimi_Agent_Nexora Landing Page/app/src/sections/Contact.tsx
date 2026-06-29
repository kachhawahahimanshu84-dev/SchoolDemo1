import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  { icon: MapPin, label: 'Visit Us', value: '123 Academy Drive, New York, NY 10001' },
  { icon: Phone, label: 'Call Us', value: '+1 (234) 567-890' },
  { icon: Mail, label: 'Email Us', value: 'info@stellaracademy.edu' },
  { icon: Clock, label: 'Office Hours', value: 'Mon - Fri: 8:00 AM - 5:00 PM' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-info-item',
        { opacity: 0, x: -40 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <section ref={sectionRef} className="py-32 px-6" id="contact">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-[#00f0ff] text-sm uppercase tracking-widest font-sans font-medium mb-4 block">
            Get in Touch
          </span>
          <h2
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-white"
            style={{ letterSpacing: '-0.02em' }}
          >
            Contact Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <p className="text-white/70 font-sans mb-10 leading-relaxed">
              We would love to hear from you. Whether you have questions about admissions,
              programs, or campus life, our team is here to help guide you through every step.
            </p>

            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact-info-item flex items-start gap-4 opacity-0">
                  <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-[#00f0ff]" />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs uppercase tracking-wider font-sans mb-1">
                      {item.label}
                    </p>
                    <p className="text-white font-sans">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="mt-10 glass rounded-2xl overflow-hidden aspect-video">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.02%2C40.70%2C-73.95%2C40.78&layer=mapnik"
                className="w-full h-full border-0"
                loading="lazy"
                title="School Location"
              />
            </div>
          </div>

          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 md:p-10 opacity-0"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                <CheckCircle className="w-16 h-16 text-[#a3ff12] mb-4" />
                <h3 className="font-serif text-2xl text-white mb-2">Message Sent!</h3>
                <p className="text-white/60 font-sans">We will get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl text-white mb-6">Send a Message</h3>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
                    />
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors appearance-none"
                    >
                      <option value="" className="bg-[#0d1117]">Select Subject</option>
                      <option value="admission" className="bg-[#0d1117]">Admission Inquiry</option>
                      <option value="tour" className="bg-[#0d1117]">Campus Tour</option>
                      <option value="academic" className="bg-[#0d1117]">Academic Programs</option>
                      <option value="other" className="bg-[#0d1117]">Other</option>
                    </select>
                  </div>
                  <textarea
                    placeholder="Your Message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors resize-none"
                  />
                  <MagneticButton variant="primary" size="md" className="w-full justify-center">
                    <Send className="w-4 h-4" />
                    Send Message
                  </MagneticButton>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
