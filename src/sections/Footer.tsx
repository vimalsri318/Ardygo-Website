"use client";

import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-bg-light border-t border-[#ECECEC] py-12 px-6 md:px-12 mt-10">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#6B7280]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#6D4AFF]/60" fill="currentColor" />
          <span className="font-display font-bold text-[#111111] tracking-tight">
            ArdyGo
          </span>
          <span className="text-xs">&copy; {new Date().getFullYear()} ArdyGo. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[#6D4AFF] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#6D4AFF] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#6D4AFF] transition-colors">Support</a>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto text-center mt-8 pt-6 border-t border-[#ECECEC]/60 text-xs text-[#6B7280]/60 italic font-medium">
        "I hope you do the thing you said mattered."
      </div>
    </footer>
  );
}
