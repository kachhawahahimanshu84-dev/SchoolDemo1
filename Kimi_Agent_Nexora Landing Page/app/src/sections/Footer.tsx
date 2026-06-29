import { useState } from 'react';
import {
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Heart,
} from 'lucide-react';

const footerLinks = {
  'About': ['Our Story', 'Leadership', 'Faculty', 'Careers', 'News'],
  'Admissions': ['How to Apply', 'Tuition & Fees', 'Scholarships', 'Visit Campus', 'FAQ'],
  'Academics': ['Curriculum', 'STEM Programs', 'Arts & Music', 'Athletics', 'Library'],
  'Community': ['Parent Portal', 'Alumni Network', 'Events Calendar', 'Support Us', 'Contact'],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative pt-24 pb-8 px-6" id="careers">
      {/* Top divider */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-[1200px] mx-auto">
        {/* Newsletter */}
        <div className="glass rounded-3xl p-8 md:p-12 mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <h3
              className="font-serif text-2xl md:text-3xl text-white mb-2"
              style={{ letterSpacing: '-0.02em' }}
            >
              Stay Connected
            </h3>
            <p className="text-white/60 font-sans text-sm">
              Get the latest news, events, and updates delivered to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex w-full lg:w-auto gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 lg:w-72 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-sans text-sm focus:outline-none focus:border-[#00f0ff]/50 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-white text-[#0d1117] rounded-full font-medium text-sm hover:bg-[#00f0ff] transition-colors flex items-center gap-2 flex-shrink-0"
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <h4
              className="font-serif text-2xl text-white mb-4"
              style={{ letterSpacing: '-0.03em' }}
            >
              Stellar Academy
            </h4>
            <p className="text-white/50 text-sm font-sans leading-relaxed mb-6">
              Shaping tomorrow&apos;s leaders through excellence in education, innovation, and character development.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h5 className="text-white font-sans font-medium text-sm mb-4">{title}</h5>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-white/40 hover:text-white text-sm font-sans transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Strip */}
        <div className="flex flex-wrap items-center justify-center gap-6 py-6 border-t border-b border-white/5 mb-8 text-sm text-white/40 font-sans">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            123 Academy Drive, New York, NY 10001
          </span>
          <span className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            +1 (234) 567-890
          </span>
          <span className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            info@stellaracademy.edu
          </span>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30 font-sans">
          <p className="flex items-center gap-1">
            &copy; 2026 Stellar Academy. Made with <Heart className="w-3 h-3 text-red-400 fill-red-400" /> for education.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
