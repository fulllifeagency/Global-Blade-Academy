import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="h-10 w-10 bg-brand-accent rounded-sm flex items-center justify-center font-display font-bold text-xl text-brand-dark">
              GBA
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Global Blade Academy is a pioneering training institute dedicated to producing the world's safest, most skilled wind turbine blade technicians.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Program</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-brand-accent transition-colors">Foundation Level</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Core Skills</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Advanced Repairs</a></li>
              <li><a href="#" className="hover:text-brand-accent transition-colors">Master Tech Track</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>info@globalbladeacademy.com</li>
              <li>+1 (555) WIND-FIX</li>
              <li>
                123 Industrial Parkway<br />
                Windy City, TX 75001
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h4 className="font-display font-bold text-lg mb-6">Stay Updated</h4>
             <p className="text-slate-400 text-sm mb-4">Get the latest course schedules and industry news.</p>
             <div className="flex">
               <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-800 border-none px-4 py-2 text-sm w-full focus:ring-1 focus:ring-brand-accent outline-none"
               />
               <button className="bg-brand-accent text-brand-dark px-4 hover:bg-yellow-400 transition-colors">
                 <ArrowRight size={18} />
               </button>
             </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-xs">
            © 2024 Global Blade Academy. All Rights Reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;