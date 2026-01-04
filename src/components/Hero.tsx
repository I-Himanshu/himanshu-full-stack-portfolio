
import React from 'react';
import { Github, Linkedin, Mail, MapPin, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { logEvent } from '../services/analytics';

// Custom SVG Icons for brands not in Lucide or to maintain specific style
const TelegramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" height="18" width="18">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.743.025.566.566 0 0 0 .216.037.575.575 0 0 0 .315-.125.556.556 0 0 0 .212-.463V.566a.566.566 0 0 0-.063-.266.563.563 0 0 0-.236-.214A11.96 11.96 0 0 0 11.944 0zm5.38 5.784c-.116 2.805-1.43 9.68-2.07 12.926-.27 1.373-.757 1.706-1.24 1.745-1.053.085-1.848-.686-2.864-1.34-1.59-1.025-2.5-1.666-4.053-2.673-1.794-1.164.188-1.803 1.056-2.69 2.273-2.32 4.61-3.958 4.61-3.958s.13-.122-.016-.017c-.15.105-3.64 2.274-4.11 2.587-.67.447-1.278.665-1.82.652-1.203-.028-2.355-.445-3.51-.76-.795-.216-1.423-.33-1.367-.895.03-.284.425-.572 1.168-.868 4.6-1.97 7.67-3.268 9.213-3.895 4.376-1.78 5.284-2.086 5.877-2.096.13 0 .422.03.61.196.16.14.204.335.225.474.012.1.028.29.012.6z" />
  </svg>
);

const DevToIcon = () => (
  <svg viewBox="0 0 448 512" fill="currentColor" height="18" width="18">
    <path d="M120.12 208.29c-3.88-2.9-7.77-4.35-13.2-4.35H60.03v104.11h46.88c5.43 0 9.32-1.45 13.2-4.35 10.15-7.7 10.15-26.47 10.15-46.72s.01-39.02-10.14-48.69zM448 80v352c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V80c0-26.51 21.49-48 48-48h352c26.51 0 48 21.49 48 48zm-97.02 301.45l-57.85-214.22h-35.34l-57.9 214.22h31.96l10.21-43.19h66.21l10.26 43.19h32.45zM226.79 283.43h-44.57l21.2-88.76 23.37 88.76zm26.96-126.55h-36.94v214.22h36.94V156.88zm157.06 214.22l-18.17-64.84-18.06 64.84h-33.86l33.82-108.56L339.73 156.9h35.08l17.29 70.89 17.51-70.89h34.9l-35.45 105.7 33.62 108.49h-33.86zM89.76 156.88H0v214.22h90.73c43.14 0 71.87-26.68 71.87-106.11 0-81.82-29.74-108.11-72.84-108.11z"/>
  </svg>
);

const MediumIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" height="18" width="18">
    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>
);

const StackOverflowIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" height="18" width="18">
    <path d="M18.986 21.865v-6.404h2.134V24H1.844v-8.539h2.13v6.404h15.012zM6.111 19.731H16.85v-2.137H6.111v2.137zm.259-4.852l10.48 2.189.451-2.07-10.478-2.187-.453 2.068zm1.318-5.056l10.202 3.223.676-2.013-10.202-3.223-.676 2.013zm2.963-4.485l9.245 4.697.973-1.876-9.246-4.696-.972 1.875zm5.029-4.82l1.637 1.344 7.625-7.901-1.637-1.344-7.625 7.901z"/>
  </svg>
);

const Hero: React.FC = () => {
  return (
    <section id="home" className="pt-40 pb-20 px-6 sm:px-12 max-w-5xl mx-auto min-h-[90vh] flex items-center">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
             <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium tracking-wide uppercase">
               Available for hire
             </div>
             <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white">
              Himanshu <br className="hidden sm:block" />
              <span className="text-neutral-500">Kumar.</span>
            </h1>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl text-indigo-400 font-light">
              {PERSONAL_INFO.role}
            </h2>
            
            <p className="text-neutral-400 leading-relaxed max-w-xl text-lg">
              {PERSONAL_INFO.bio}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href={PERSONAL_INFO.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => logEvent('download_resume', 'hero')}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 text-white font-medium hover:bg-indigo-700 hover:scale-105 transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)]"
            >
              <FileText size={18} />
              <span>Resume</span>
            </a>
            <a 
              href={`mailto:${PERSONAL_INFO.email}`}
              onClick={() => logEvent('click_email', 'hero')}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-neutral-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              <Mail size={18} />
              <span>Email Me</span>
            </a>
            
            {/* Social Icons Row */}
            <div className="flex items-center gap-2 ml-2">
              <a 
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                onClick={() => logEvent('click_social', 'linkedin')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                <Linkedin size={18} className="group-hover:text-indigo-400 transition-colors" />
              </a>
              <a 
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                onClick={() => logEvent('click_social', 'github')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                <Github size={20} className="group-hover:text-indigo-400 transition-colors" />
              </a>
               <a 
                href={PERSONAL_INFO.social.telegram}
                target="_blank"
                rel="noreferrer"
                title="Telegram"
                onClick={() => logEvent('click_social', 'telegram')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                <div className="group-hover:text-indigo-400 transition-colors">
                  <TelegramIcon />
                </div>
              </a>
               <a 
                href={PERSONAL_INFO.social.devto}
                target="_blank"
                rel="noreferrer"
                title="Dev.to"
                onClick={() => logEvent('click_social', 'devto')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                <div className="group-hover:text-indigo-400 transition-colors">
                  <DevToIcon />
                </div>
              </a>
               <a 
                href={PERSONAL_INFO.social.medium}
                target="_blank"
                rel="noreferrer"
                title="Medium"
                onClick={() => logEvent('click_social', 'medium')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                 <div className="group-hover:text-indigo-400 transition-colors">
                  <MediumIcon />
                </div>
              </a>
               <a 
                href={PERSONAL_INFO.social.stackoverflow}
                target="_blank"
                rel="noreferrer"
                title="Stack Overflow"
                onClick={() => logEvent('click_social', 'stackoverflow')}
                className="flex items-center justify-center w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:border-neutral-600 hover:text-white transition-all group"
              >
                 <div className="group-hover:text-indigo-400 transition-colors">
                  <StackOverflowIcon />
                </div>
              </a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-neutral-500 text-sm pt-4">
             <MapPin size={16} />
             <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>
        
        {/* Abstract decorative element representing code/tech */}
        <div className="hidden md:block w-72 h-72 relative opacity-90">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-neutral-800 fill-current opacity-30 drop-shadow-2xl">
            <path transform="translate(100 100)" d="M45.7,-76.3C58.9,-69.3,69.1,-55.6,76.5,-41.4C83.9,-27.2,88.5,-12.5,85.6,1.1C82.7,14.7,72.3,27.2,62.1,38.2C51.9,49.2,41.9,58.7,30.3,64.9C18.7,71.1,5.5,74,-8.1,75.3C-21.7,76.6,-35.7,76.3,-47.3,70.1C-58.9,63.9,-68.1,51.8,-74.6,38.6C-81.1,25.4,-84.9,11.1,-82.9,-2.4C-80.9,-15.9,-73.1,-28.6,-63.3,-38.7C-53.5,-48.8,-41.7,-56.3,-29.9,-64.1C-18.1,-71.9,-6.3,-80,7.1,-81.2C20.5,-82.4,32.5,-83.3,45.7,-76.3Z" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shadow-2xl">
              <span className="text-4xl">👨‍💻</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;