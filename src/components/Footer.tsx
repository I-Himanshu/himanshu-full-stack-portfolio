
import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { logEvent } from '../services/analytics';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-neutral-900 mt-20">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-neutral-500">
        <p>© {new Date().getFullYear()} Himanshu Kumar. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a 
            href={PERSONAL_INFO.resume} 
            target="_blank" 
            rel="noreferrer" 
            onClick={() => logEvent('download_resume', 'footer')}
            className="hover:text-white transition-colors"
          >
            Resume
          </a>
          <a 
            href={`https://${PERSONAL_INFO.linkedin}`} 
            target="_blank" 
            rel="noreferrer" 
            onClick={() => logEvent('click_social', 'linkedin_footer')}
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a 
            href={`mailto:${PERSONAL_INFO.email}`} 
            onClick={() => logEvent('click_email', 'footer')}
            className="hover:text-white transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
