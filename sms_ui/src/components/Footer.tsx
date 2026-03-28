import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#030014] relative z-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-500">
              Smart SMS System
            </span>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
              FOR CONTACT
            </span>
            <div className="flex flex-col items-center md:items-end gap-2 text-gray-300">
              <a 
                href="mailto:logicallords@gmail.com" 
                className="flex items-center gap-2 hover:text-primary-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>logicallords@gmail.com (95666 68691)</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-gray-400 flex flex-col items-center space-y-2">
          <p className="font-medium text-white text-base">Done by:</p>
          <p className="text-gray-300">Varunan KM, Vijaykumar K, Varunraj P, Sudharsan C</p>
          <p className="uppercase tracking-widest text-xs text-primary-400/80 mt-2 font-semibold">Information Technology</p>
          <p className="uppercase tracking-widest text-xs text-primary-400/80 font-semibold">VSB Engineering College, Karur</p>
          
          <p className="mt-8 text-gray-600">© {new Date().getFullYear()} Logical Lords. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
