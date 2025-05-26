import React from 'react';

const IconWrapper = ({ className, children }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: 'currentColor', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: 'currentColor', stopOpacity: 1 }} />
      </linearGradient>
      <filter id="iconGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    {children}
  </svg>
);

export const MusicIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M9 18V5l12-2v13" stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
    <circle cx="6" cy="18" r="3" stroke="url(#iconGradient)" strokeWidth="2" filter="url(#iconGlow)" />
    <circle cx="18" cy="16" r="3" stroke="url(#iconGradient)" strokeWidth="2" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const SunIcon = ({ className }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="5" stroke="url(#iconGradient)" strokeWidth="2" filter="url(#iconGlow)" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const MoonIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const FileIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
    <path d="M14 2v6h6" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const CheckIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M20 6L9 17l-5-5" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const ErrorIcon = ({ className }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="10" stroke="url(#iconGradient)" strokeWidth="2" filter="url(#iconGlow)" />
    <path d="M15 9l-6 6M9 9l6 6" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const LoadingIcon = ({ className }) => (
  <IconWrapper className={className}>
    <circle cx="12" cy="12" r="10" stroke="url(#iconGradient)" strokeWidth="2" strokeDasharray="30 30" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const FolderIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const UploadIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
    <path d="M17 8l-5-5-5 5" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
    <path d="M12 3v12" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
);

export const CloseIcon = ({ className }) => (
  <IconWrapper className={className}>
    <path d="M18 6L6 18M6 6l12 12" 
      stroke="url(#iconGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" filter="url(#iconGlow)" />
  </IconWrapper>
); 