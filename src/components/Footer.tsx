import React from 'react';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="pt-32 pb-12 border-t border-white/[0.05] bg-[#050505] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/[0.02] blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-12 mb-24">
          {/* Brand Column */}
          <div className="flex flex-col items-start col-span-1">
            <div className="text-3xl font-black tracking-tighter text-white mb-8 group cursor-default">
              WATCH<span className="text-[#c8a96e]">NOVA.</span>
            </div>
            <p className="text-[12px] font-light text-white/40 leading-relaxed max-w-[240px]">
              Redefining the essence of luxury through mathematical precision and artisanal soul.
              Crafting timepieces that transcend generations.
            </p>
            <div className="flex gap-6 mt-10">
              {['instagram', 'twitter', 'facebook'].map((social) => (
                <a key={social} href="#" className="group relative">
                  <div className="absolute -inset-2 bg-white/[0.05] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                  {social === 'instagram' && <Instagram size={18} className="text-white/30 group-hover:text-[#c8a96e] transition-colors relative z-10" />}
                  {social === 'twitter' && <Twitter size={18} className="text-white/30 group-hover:text-[#c8a96e] transition-colors relative z-10" />}
                  {social === 'facebook' && <Facebook size={18} className="text-white/30 group-hover:text-[#c8a96e] transition-colors relative z-10" />}
                </a>
              ))}
            </div>
          </div>

          {/* Collections Links */}
          <div className="flex flex-col">
            <h4 className="text-[#c8a96e] text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Collections</h4>
            <ul className="flex flex-col space-y-5 text-[12px] text-white/40 font-light">
              {['The Vanguard Series', 'Aero Chronograph', 'Deep Sea Master', 'Heritage Classic'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-all duration-300 hover:pl-2 flex items-center group">
                    <span className="w-0 h-[1px] bg-[#c8a96e] mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services Links */}
          <div className="flex flex-col">
            <h4 className="text-[#c8a96e] text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Service</h4>
            <ul className="flex flex-col space-y-5 text-[12px] text-white/40 font-light">
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Contact Concierge', href: '/contact' },
                { name: 'Find a Boutique', href: '#' },
                { name: 'Authenticity Guarantee', href: '#' }
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="hover:text-white transition-all duration-300 hover:pl-2 flex items-center group">
                    <span className="w-0 h-[1px] bg-[#c8a96e] mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col">
            <h4 className="text-[#c8a96e] text-[10px] uppercase tracking-[0.4em] font-bold mb-8">The Nova Journal</h4>
            <p className="text-[12px] font-light text-white/40 mb-8 leading-relaxed">
              Join our exclusive inner circle for horological insights and private collection launches.
            </p>
            <div className="relative group">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="bg-transparent border-b border-white/10 py-3 text-[10px] tracking-[0.2em] text-white outline-none w-full focus:border-[#c8a96e] transition-colors placeholder:text-white/20"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-white/20 hover:text-[#c8a96e] transition-colors p-2">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/10">
          <div className="text-[9px] text-white/40 tracking-[0.3em] uppercase mb-6 md:mb-0">
            © 2026 WATCHNOVA. <span className="hidden md:inline mx-2 text-[#c8a96e]">|</span> CRAFTED FOR PERSISTENCE.
          </div>
          <div className="flex gap-10 text-[9px] text-white/40 tracking-[0.3em] uppercase">
            {['Terms', 'Privacy', 'Cookies'].map((item) => (
              <a key={item} href="#" className="hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
