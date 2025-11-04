import { motion } from 'motion/react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  animated?: boolean;
}

export function Logo({ size = 'md', showText = true, animated = true }: LogoProps) {
  const sizes = {
    sm: { emblem: 40, text: '1rem', subtext: '0.7rem' },
    md: { emblem: 48, text: '1.25rem', subtext: '0.875rem' },
    lg: { emblem: 64, text: '1.5rem', subtext: '1rem' },
  };

  const currentSize = sizes[size];

  const EmblemSVG = () => (
    <svg
      width={currentSize.emblem}
      height={currentSize.emblem}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shield Background */}
      <motion.path
        d="M50 5 L85 20 L85 45 C85 65 70 85 50 95 C30 85 15 65 15 45 L15 20 Z"
        fill="#003366"
        initial={animated ? { scale: 0 } : {}}
        animate={animated ? { scale: 1 } : {}}
        transition={animated ? { duration: 0.5, type: 'spring' } : {}}
      />
      
      {/* Gold Border */}
      <motion.path
        d="M50 5 L85 20 L85 45 C85 65 70 85 50 95 C30 85 15 65 15 45 L15 20 Z"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
        initial={animated ? { pathLength: 0 } : {}}
        animate={animated ? { pathLength: 1 } : {}}
        transition={animated ? { duration: 1, delay: 0.3 } : {}}
      />

      {/* Inner Shield Detail */}
      <motion.path
        d="M50 12 L78 24 L78 44 C78 61 66 78 50 87 C34 78 22 61 22 44 L22 24 Z"
        fill="#800000"
        initial={animated ? { opacity: 0 } : {}}
        animate={animated ? { opacity: 1 } : {}}
        transition={animated ? { duration: 0.5, delay: 0.5 } : {}}
      />

      {/* Book Icon */}
      <motion.g
        initial={animated ? { y: -10, opacity: 0 } : {}}
        animate={animated ? { y: 0, opacity: 1 } : {}}
        transition={animated ? { duration: 0.5, delay: 0.7 } : {}}
      >
        {/* Open Book */}
        <path
          d="M35 35 L35 60 L48 55 L48 30 Z"
          fill="#D4AF37"
          stroke="#FFD700"
          strokeWidth="1"
        />
        <path
          d="M52 30 L52 55 L65 60 L65 35 Z"
          fill="#D4AF37"
          stroke="#FFD700"
          strokeWidth="1"
        />
        {/* Book Pages Detail */}
        <path d="M38 40 L45 38" stroke="#003366" strokeWidth="0.5" />
        <path d="M38 45 L45 43" stroke="#003366" strokeWidth="0.5" />
        <path d="M38 50 L45 48" stroke="#003366" strokeWidth="0.5" />
        <path d="M55 38 L62 40" stroke="#003366" strokeWidth="0.5" />
        <path d="M55 43 L62 45" stroke="#003366" strokeWidth="0.5" />
        <path d="M55 48 L62 50" stroke="#003366" strokeWidth="0.5" />
      </motion.g>

      {/* Star of Excellence */}
      <motion.g
        initial={animated ? { scale: 0, rotate: -180 } : {}}
        animate={animated ? { scale: 1, rotate: 0 } : {}}
        transition={animated ? { duration: 0.6, delay: 0.9, type: 'spring' } : {}}
      >
        <path
          d="M50 25 L52 30 L57 30 L53 33 L55 38 L50 35 L45 38 L47 33 L43 30 L48 30 Z"
          fill="#FFD700"
          stroke="#D4AF37"
          strokeWidth="0.5"
        />
      </motion.g>

      {/* Laurel Leaves - Left */}
      <motion.path
        d="M30 65 Q28 68 30 70 Q32 68 30 65 M28 68 Q26 71 28 73 Q30 71 28 68"
        stroke="#D4AF37"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : {}}
        animate={animated ? { pathLength: 1, opacity: 1 } : {}}
        transition={animated ? { duration: 0.8, delay: 1.1 } : {}}
      />

      {/* Laurel Leaves - Right */}
      <motion.path
        d="M70 65 Q72 68 70 70 Q68 68 70 65 M72 68 Q74 71 72 73 Q70 71 72 68"
        stroke="#D4AF37"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        initial={animated ? { pathLength: 0, opacity: 0 } : {}}
        animate={animated ? { pathLength: 1, opacity: 1 } : {}}
        transition={animated ? { duration: 0.8, delay: 1.1 } : {}}
      />

      {/* Bottom Banner */}
      <motion.path
        d="M30 75 L70 75 L68 78 L50 80 L32 78 Z"
        fill="#D4AF37"
        initial={animated ? { scaleX: 0 } : {}}
        animate={animated ? { scaleX: 1 } : {}}
        transition={animated ? { duration: 0.5, delay: 1.3 } : {}}
      />
      
      {/* "RC" Monogram in Banner */}
      <motion.text
        x="50"
        y="79"
        textAnchor="middle"
        fill="#003366"
        fontSize="6"
        fontWeight="bold"
        fontFamily="serif"
        initial={animated ? { opacity: 0 } : {}}
        animate={animated ? { opacity: 1 } : {}}
        transition={animated ? { duration: 0.5, delay: 1.5 } : {}}
      >
        RC
      </motion.text>
    </svg>
  );

  return (
    <div className="flex items-center gap-3">
      <motion.div
        whileHover={animated ? { scale: 1.05, rotate: 5 } : {}}
        transition={{ type: 'spring', stiffness: 400 }}
      >
        <EmblemSVG />
      </motion.div>
      
      {showText && (
        <div>
          <motion.h1
            className="text-white leading-none"
            style={{ fontSize: currentSize.text, fontWeight: 'bold', lineHeight: '1.2' }}
            initial={animated ? { opacity: 0, x: -20 } : {}}
            animate={animated ? { opacity: 1, x: 0 } : {}}
            transition={animated ? { duration: 0.5, delay: 0.8 } : {}}
          >
            Regional College
          </motion.h1>
          <motion.p
            className="text-white/80"
            style={{ fontSize: currentSize.subtext }}
            initial={animated ? { opacity: 0, x: -20 } : {}}
            animate={animated ? { opacity: 1, x: 0 } : {}}
            transition={animated ? { duration: 0.5, delay: 1 } : {}}
          >
            Jaipur
          </motion.p>
        </div>
      )}
    </div>
  );
}

// Alternative Circular Badge Logo
export function LogoBadge({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 40,
    md: 56,
    lg: 72,
  };

  const currentSize = sizes[size];

  return (
    <motion.div
      className="relative"
      whileHover={{ rotate: 360 }}
      transition={{ duration: 0.8 }}
    >
      <svg
        width={currentSize}
        height={currentSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circle - Gold */}
        <circle cx="50" cy="50" r="48" fill="#D4AF37" />
        
        {/* Middle Circle - Blue */}
        <circle cx="50" cy="50" r="42" fill="#003366" />
        
        {/* Inner Circle - Maroon */}
        <circle cx="50" cy="50" r="36" fill="#800000" />
        
        {/* Graduation Cap */}
        <g transform="translate(50, 50)">
          {/* Cap Top */}
          <path
            d="M-15 -10 L15 -10 L15 -6 L-15 -6 Z"
            fill="#D4AF37"
          />
          {/* Cap Base */}
          <path
            d="M-12 -6 L12 -6 L10 2 L-10 2 Z"
            fill="#FFD700"
          />
          {/* Tassel */}
          <circle cx="12" cy="-8" r="1.5" fill="#D4AF37" />
          <line x1="12" y1="-6" x2="12" y2="0" stroke="#D4AF37" strokeWidth="0.5" />
        </g>

        {/* Text - R */}
        <text
          x="38"
          y="60"
          fill="#D4AF37"
          fontSize="20"
          fontWeight="bold"
          fontFamily="serif"
        >
          R
        </text>
        
        {/* Text - C */}
        <text
          x="54"
          y="60"
          fill="#D4AF37"
          fontSize="20"
          fontWeight="bold"
          fontFamily="serif"
        >
          C
        </text>

        {/* Bottom Arc Text Path */}
        <path
          id="arcPath"
          d="M 20 70 A 30 30 0 0 0 80 70"
          fill="none"
        />
        <text fill="#FFD700" fontSize="6" fontWeight="600">
          <textPath href="#arcPath" startOffset="50%" textAnchor="middle">
            EXCELLENCE • SINCE 2000
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}

// Minimal Monogram Logo
export function LogoMonogram({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: 40,
    md: 56,
    lg: 80,
  };

  const currentSize = sizes[size];

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg
        width={currentSize}
        height={currentSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background Square with Rounded Corners */}
        <rect x="5" y="5" width="90" height="90" rx="20" fill="#003366" />
        
        {/* Inner Accent */}
        <rect x="10" y="10" width="80" height="80" rx="16" fill="#800000" />
        
        {/* Gold Border */}
        <rect x="15" y="15" width="70" height="70" rx="12" fill="none" stroke="#D4AF37" strokeWidth="2" />
        
        {/* Monogram R */}
        <text
          x="30"
          y="68"
          fill="#D4AF37"
          fontSize="36"
          fontWeight="bold"
          fontFamily="serif"
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
        >
          R
        </text>
        
        {/* Monogram C */}
        <text
          x="58"
          y="68"
          fill="#FFD700"
          fontSize="36"
          fontWeight="bold"
          fontFamily="serif"
          style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
        >
          C
        </text>

        {/* Top Decoration Line */}
        <line x1="25" y1="28" x2="75" y2="28" stroke="#D4AF37" strokeWidth="1" />
        
        {/* Small Stars */}
        <circle cx="22" cy="25" r="1.5" fill="#FFD700" />
        <circle cx="78" cy="25" r="1.5" fill="#FFD700" />
      </svg>
    </motion.div>
  );
}
