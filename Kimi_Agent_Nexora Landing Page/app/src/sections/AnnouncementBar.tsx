import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w-full h-12 bg-gradient-to-r from-[#1e3a8a] to-[#0d3b66] flex items-center justify-center relative z-50 px-4">
      <div className="flex items-center gap-3">
        <Sparkles className="w-4 h-4 text-[#00f0ff]" />
        <p className="text-sm text-white/90 font-sans">
          Experience a campus designed for the future of learning. Book a discovery tour today.
        </p>
        <a
          href="#programs"
          className="ml-3 px-4 py-1 bg-white text-[#1e3a8a] text-xs font-semibold rounded-full hover:bg-white/90 transition-colors"
        >
          Explore Programs
        </a>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 text-white/60 hover:text-white transition-colors"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
