import React from 'react';
import { IconProps } from '../types';
import { IconRenderer } from '../components/IconRenderer';

// --- SYSTEM / LIFECYCLE ---

export const DevHost: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M10 42 C10 37 14 34 18 34 H46 C50 34 54 37 54 42 V47 H10 V42 Z" />
    <path d="M32 47 C32 51 34 53 36 56 C38 59 36 62 33 63" />
    <path d="M32 49 C28 51 25 54 22 56" strokeWidth={1} />
    <path d="M34 52 C38 54 41 57 44 58" strokeWidth={1} />
  </IconRenderer>
);

/**
 * DevCpu - The metabolic heart of processing.
 * A dense, multifaceted seed pod with internal "nerve" circuitry and external dendrites.
 */
export const DevCpu: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Central Core Pod */}
    <path d="M32 18 L44 26 V38 L32 46 L20 38 V26 L32 18 Z" strokeWidth={2.5} />
    {/* Internal "Circuitry" Veins */}
    <path d="M32 18 V46 M20 26 H44 M20 38 H44" strokeWidth={1} opacity="0.4" />
    <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
    {/* External Data Filaments */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map(rot => (
      <line 
        key={rot}
        x1={32 + 14 * Math.cos(rot * Math.PI / 180)} 
        y1={32 + 14 * Math.sin(rot * Math.PI / 180)} 
        x2={32 + 22 * Math.cos(rot * Math.PI / 180)} 
        y2={32 + 22 * Math.sin(rot * Math.PI / 180)} 
        strokeWidth={1.5}
        opacity="0.6"
      />
    ))}
  </IconRenderer>
);

/**
 * DevPlatform - The sturdy architectural substrate.
 * A thick mycelial plateau or root-plate supported by sturdy trunks.
 */
export const DevPlatform: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Horizontal Substrate Plate */}
    <path d="M10 44 H54" strokeWidth={4} />
    <path d="M12 48 H52" strokeWidth={1.5} opacity="0.5" />
    {/* Supporting Trunks */}
    <path d="M22 44 V58 M32 44 V58 M42 44 V58" strokeWidth={2.5} />
    {/* Descending Support Roots */}
    <path d="M18 58 Q14 62 10 62" strokeWidth={1} opacity="0.3" />
    <path d="M46 58 Q50 62 54 62" strokeWidth={1} opacity="0.3" />
    {/* Top Surface Sprouts */}
    <path d="M15 44 V40 M32 44 V36 M49 44 V40" strokeWidth={1.5} />
  </IconRenderer>
);

export const SvcInit: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <line x1="10" y1="50" x2="54" y2="50" strokeWidth={1} opacity="0.4" />
    <path d="M32 50 V44" strokeWidth={3} />
    <path d="M32 44 Q36 40 40 42" strokeWidth={2} />
    <path d="M32 44 Q28 40 24 42" strokeWidth={2} />
  </IconRenderer>
);

export const SvcShutdown: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 10 V32" strokeWidth={2} opacity="0.3" />
    <g transform="translate(32, 32) rotate(160)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
      <path d="M0 0 L4 -12" strokeWidth={1} opacity="0.3" />
    </g>
  </IconRenderer>
);

export const SvcService: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V14" strokeWidth={2.5} />
    <g transform="translate(32, 34) rotate(-30)">
      <path d="M0 0 C4 -4 12 -12 4 -16 C-4 -12 -2 -4 0 0 Z" />
    </g>
    <g transform="translate(32, 34) rotate(210)">
      <path d="M0 0 C4 -4 12 -12 4 -16 C-4 -12 -2 -4 0 0 Z" />
    </g>
  </IconRenderer>
);

// --- EXECUTION / CONTROL ---

export const Bran: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M30 8 C18 8 10 16 10 28 C10 40 14 54 30 54" strokeWidth={3} fill="none" />
    <path d="M34 8 C46 8 54 16 54 28 C54 40 50 54 34 54" strokeWidth={3} fill="none" />
    <path d="M30 8 L32 14 L29 22 L34 32 L31 42 L34 54" strokeWidth={1.5} opacity="0.5" />
    <path d="M16 22 Q20 20 24 22" strokeWidth={0.5} opacity="0.3" />
    <path d="M48 38 Q44 40 40 38" strokeWidth={0.5} opacity="0.3" />
  </IconRenderer>
);

export const ProcKernel: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 50 C44 50 48 38 48 28 C48 18 40 12 32 12 C24 12 16 18 16 28 C16 38 20 50 32 50 Z" />
    <circle cx="32" cy="34" r="4.5" fill="currentColor" stroke="none" />
    <path d="M32 34 C32 28 36 24 40 22" strokeWidth={2} />
    <path d="M40 22 Q42 20 44 22" strokeWidth={1} />
    <path d="M24 22 Q26 20 28 21" strokeWidth={0.5} opacity="0.3" />
    <path d="M40 42 Q38 45 34 46" strokeWidth={0.5} opacity="0.3" />
  </IconRenderer>
);

export const ProcTask: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V42" strokeWidth={2} />
    <circle cx="32" cy="34" r="8" strokeWidth={2.5} />
    <path d="M32 34 L36 30" strokeWidth={1.5} opacity="0.4" />
  </IconRenderer>
);

export const ProcJob: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V42" strokeWidth={2} />
    <circle cx="32" cy="34" r="8" strokeWidth={2.5} />
    <circle cx="32" cy="34" r="12" strokeWidth={1} strokeDasharray="2 4" opacity="0.5" />
  </IconRenderer>
);

/**
 * BootModule - A portable unit of execution or logic.
 * A rhizome-style node segment with symmetrical connection points.
 */
export const BootModule: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Main Rhizome Node Body */}
    <rect x="22" y="22" width="20" height="20" rx="4" strokeWidth={2.5} />
    {/* Connection Channels */}
    <path d="M32 10 V22 M32 42 V54 M10 32 H22 M42 32 H54" strokeWidth={2} opacity="0.6" />
    {/* Internal segmentation lines */}
    <path d="M32 22 V42 M22 32 H42" strokeWidth={1} opacity="0.3" />
    {/* Terminal Buds */}
    <circle cx="32" cy="12" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="32" cy="52" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="12" cy="32" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="52" cy="32" r="2.5" fill="currentColor" stroke="none" />
  </IconRenderer>
);

export const SvcWorker: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M26 54 V10" strokeWidth={2} />
    <path d="M38 54 V10" strokeWidth={2} />
    <path d="M26 32 H38" strokeWidth={1} opacity="0.3" />
  </IconRenderer>
);

// --- MEMORY / STORAGE ---

export const MemHeap: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M10 50 C10 30 20 20 32 20 C44 20 54 30 54 50" strokeWidth={3} />
    <circle cx="20" cy="42" r="1" fill="currentColor" stroke="none" />
    <circle cx="32" cy="34" r="1" fill="currentColor" stroke="none" />
    <circle cx="44" cy="45" r="1" fill="currentColor" stroke="none" />
  </IconRenderer>
);

export const MemStack: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {[16, 28, 40].map(y => (
      <rect key={y} x="20" y={y} width="24" height="8" rx="4" strokeWidth={2} />
    ))}
  </IconRenderer>
);

export const MemPage: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <rect x="18" y="18" width="28" height="28" rx="6" strokeWidth={2.5} />
  </IconRenderer>
);

export const DevStorage: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 10 C42 10 48 18 48 32 C48 46 42 54 32 54 C22 54 16 46 16 32 C16 18 22 10 32 10 Z" strokeWidth={3} />
    <line x1="16" y1="24" x2="48" y2="24" strokeWidth={1.5} opacity="0.3" />
    <line x1="16" y1="32" x2="48" y2="32" strokeWidth={1.5} opacity="0.3" />
    <line x1="16" y1="40" x2="48" y2="40" strokeWidth={1.5} opacity="0.3" />
  </IconRenderer>
);

// --- ASSETS & MEDIA ---

/**
 * AssetMedia - A harvested piece of media or content.
 * A glistening resin drop with a clear internal facet.
 */
export const AssetMedia: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Drop base shape */}
    <path d="M32 10 C32 10 48 26 48 38 C48 48 40 54 32 54 C24 54 16 48 16 38 C16 26 32 10 32 10 Z" strokeWidth={3} />
    {/* Internal facet/glint */}
    <path d="M32 18 C38 24 40 34 32 46" strokeWidth={1.5} opacity="0.4" fill="none" />
    <circle cx="36" cy="26" r="1.5" fill="currentColor" stroke="none" opacity="0.7" />
    {/* Media-like hint (triangle shape in resin) */}
    <path d="M28 32 L38 38 L28 44 Z" fill="currentColor" stroke="none" opacity="0.3" />
  </IconRenderer>
);

// --- DEVICES / IO ---

/**
 * DevRtcCmos - Persistent hardware clock and configuration.
 * A thick trunk cross-section with growth rings and a seasonal pointer.
 */
export const DevRtcCmos: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Growth Rings (Non-volatile memory record) */}
    <circle cx="32" cy="32" r="22" strokeWidth={2.5} />
    <circle cx="32" cy="32" r="16" strokeWidth={1} strokeDasharray="3 4" opacity="0.5" />
    <circle cx="32" cy="32" r="10" strokeWidth={1.5} opacity="0.3" />
    
    {/* Central Core (Permanent seed) */}
    <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" />
    
    {/* Circadian Stamen (RTC pointer) */}
    <g transform="rotate(240 32 32)">
      <path d="M32 32 V12" strokeWidth={2.5} />
      <circle cx="32" cy="12" r="2" fill="currentColor" stroke="none" />
    </g>
    
    {/* Seasonal Markers */}
    {[0, 90, 180, 270].map(rot => (
      <line 
        key={rot} 
        x1="32" y1="10" x2="32" y2="13" 
        transform={`rotate(${rot} 32 32)`} 
        strokeWidth={2} 
        opacity="0.6" 
      />
    ))}
  </IconRenderer>
);

export const DevInput: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="32" cy="32" r="6" fill="currentColor" stroke="none" />
    <g transform="translate(10, 32) rotate(-90)">
      <path d="M0 0 C4 -4 10 -10 4 -14 C-2 -10 -2 -4 0 0 Z" />
    </g>
    <path d="M22 32 H26" strokeWidth={1.5} />
  </IconRenderer>
);

export const DevOutput: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="24" cy="32" r="6" fill="currentColor" stroke="none" opacity="0.5" />
    <g transform="translate(54, 32) rotate(90)">
      <path d="M0 0 C4 -4 10 -10 4 -14 C-2 -10 -2 -4 0 0 Z" />
    </g>
    <path d="M30 32 H40" strokeWidth={1.5} />
  </IconRenderer>
);

export const DevNetwork: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V34" strokeWidth={3} />
    <path d="M32 34 L16 18 M32 34 V10 M32 34 L48 18" strokeWidth={2} />
    <circle cx="16" cy="18" r="3" fill="currentColor" stroke="none" />
    <circle cx="32" cy="10" r="3" fill="currentColor" stroke="none" />
    <circle cx="48" cy="18" r="3" fill="currentColor" stroke="none" />
  </IconRenderer>
);

// --- UI / PRESENTATION ---

export const UiScene: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <g transform="translate(32, 28) rotate(0)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
    <g transform="translate(32, 28) rotate(-45)" opacity="0.6">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
    <g transform="translate(32, 28) rotate(45)" opacity="0.6">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
    <path d="M32 28 V54" strokeWidth={2} />
  </IconRenderer>
);

/**
 * UiCrown - Ultimate Apex of the Presentation Tree.
 * A central stalk supporting a regal, star-like canopy of five elegant petals.
 */
export const UiCrown: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V34" strokeWidth={2.5} opacity="0.7" />
    {[0, 72, 144, 216, 288].map(rot => (
      <g key={rot} transform={`translate(32, 34) rotate(${rot})`}>
        <path d="M0 0 C4 -8 10 -16 4 -22 C-2 -16 -2 -8 0 0 Z" />
        <circle cx="4" cy="-22" r="1.5" fill="currentColor" stroke="none" opacity="0.4" />
      </g>
    ))}
    <circle cx="32" cy="34" r="3" fill="currentColor" stroke="none" />
  </IconRenderer>
);

export const UiWidget: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <g transform="translate(32, 36) rotate(0)">
      <path d="M0 0 C6 -6 12 -12 6 -18 C0 -12 -3 -6 0 0 Z" />
    </g>
    <circle cx="32" cy="38" r="2" fill="currentColor" stroke="none" />
  </IconRenderer>
);

export const UiCursor: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M24 48 C28 40 20 32 32 16" strokeWidth={2.5} fill="none" />
    <path d="M32 16 L31 22" strokeWidth={1.5} opacity="0.5" />
  </IconRenderer>
);

export const UiTheme: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Back Petal - Gray */}
    <g transform="translate(26, 48) rotate(-20)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" fill="#9ca3af" stroke="#4b5563" strokeWidth={1} />
    </g>
    {/* Middle Petal - Themed Color */}
    <g transform="translate(32, 46)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" fill={props.fillColor} stroke={props.color} strokeWidth={2} />
    </g>
    {/* Front Petal - White */}
    <g transform="translate(38, 48) rotate(20)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" fill="#ffffff" stroke="#d1d5db" strokeWidth={1} />
    </g>
  </IconRenderer>
);

// --- TIME / STATE ---

export const TimeTimer: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="32" cy="32" r="10" strokeWidth={2.5} />
    <circle cx="32" cy="32" r="16" strokeWidth={1} strokeDasharray="2 4" opacity="0.5" />
    <line x1="32" y1="32" x2="32" y2="26" strokeWidth={1.5} />
  </IconRenderer>
);

export const TimeInterval: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="16" cy="32" r="4" strokeWidth={2} />
    <circle cx="48" cy="32" r="4" strokeWidth={2} />
    <line x1="20" y1="32" x2="44" y2="32" strokeWidth={2} />
  </IconRenderer>
);

export const TimeDeadline: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="32" cy="32" r="14" strokeWidth={1.5} opacity="0.3" />
    {[0, 120, 240].map(rot => (
      <g key={rot} transform={`rotate(${rot} 32 32)`}>
        <path d="M32 32 Q36 24 32 18 Q28 24 32 32" fill="currentColor" stroke="none" />
      </g>
    ))}
  </IconRenderer>
);

export const TimeClock: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Central Seed Head - Core similar to timer */}
    <circle cx="32" cy="32" r="10" strokeWidth={2.5} />
    
    {/* Outer Marking Ring - Same dash pattern as timer */}
    <circle cx="32" cy="32" r="22" strokeWidth={1} strokeDasharray="2 4" opacity="0.4" />
    
    {/* Tiny Leaf Hour Markers */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(rot => (
      <g key={rot} transform={`rotate(${rot} 32 32) translate(0, -22)`}>
        <circle cx="0" cy="0" r="1.5" fill="currentColor" stroke="none" opacity={rot % 90 === 0 ? 0.7 : 0.3} />
      </g>
    ))}

    {/* Center node */}
    <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
    
    {/* Hands as thin stems */}
    <path d="M32 32 L32 16" strokeWidth={2.5} />
    <path d="M32 32 L44 32" strokeWidth={1.5} opacity="0.6" />
  </IconRenderer>
);

// --- GRAPH / META ---

export const BotanicalRoot: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 42 C48 42 54 30 54 18 C54 10 44 6 32 6 C20 6 10 10 10 18 C10 30 16 42 32 42 Z" strokeWidth={2.5} />
    <path d="M18 42 Q12 48 14 54 T10 60" strokeWidth={1.5} />
    <path d="M24 42 Q20 50 22 56 T18 62" strokeWidth={1.5} />
    <path d="M30 42 Q32 52 30 60" strokeWidth={1.5} />
    <path d="M34 42 Q36 52 34 60" strokeWidth={1.5} />
    <path d="M40 42 Q44 50 42 56 T46 62" strokeWidth={1.5} />
    <path d="M46 42 Q52 48 50 54 T54 60" strokeWidth={1.5} />
    <path d="M32 6 V36" strokeWidth={0.5} opacity="0.2" />
  </IconRenderer>
);

export const MetaGraph: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 8 C16 8 8 16 8 32 C8 48 16 56 32 56 C48 56 56 48 56 32 C56 16 48 8 32 8" strokeWidth={1} strokeDasharray="4 4" opacity="0.4" />
    <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
    <circle cx="40" cy="32" r="3" fill="currentColor" stroke="none" />
    <circle cx="28" cy="44" r="3" fill="currentColor" stroke="none" />
    <path d="M24 24 L40 32 L28 44 Z" strokeWidth={1} opacity="0.2" fill="none" />
  </IconRenderer>
);

export const MetaNamespace: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M10 54 L32 32 V10" strokeWidth={2.5} opacity="0.3" />
    <g transform="translate(32, 24) rotate(45)">
      <rect x="0" y="-6" width="20" height="12" rx="4" strokeWidth={2} />
      <circle cx="4" cy="0" r="1.5" fill="currentColor" stroke="none" />
    </g>
  </IconRenderer>
);

export const MetaVersion: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Dandelion dispersal */}
    <g transform="translate(32, 54)">
      <path d="M0 0 V-14" strokeWidth={2} /> {/* Main stem */}
      <circle cx="0" cy="-14" r="1.2" fill="currentColor" stroke="none" /> {/* Seed base */}
      {/* Intact seeds */}
      {[-40, -15, 10, 35].map(rot => (
        <line key={rot} x1="0" y1="-14" x2={8 * Math.sin(rot * Math.PI / 180)} y2={-14 - 8 * Math.cos(rot * Math.PI / 180)} strokeWidth={0.8} opacity="0.4" />
      ))}
    </g>
    {/* Dispersing seed 1 */}
    <g transform="translate(42, 26) rotate(35)">
      <path d="M0 0 V-10" strokeWidth={1.5} opacity="0.8" />
      <circle cx="0" cy="-10" r="1" fill="currentColor" stroke="none" />
      {[-25, 0, 25].map(rot => (
        <line key={rot} x1="0" y1="-10" x2={6 * Math.sin(rot * Math.PI / 180)} y2={-10 - 6 * Math.cos(rot * Math.PI / 180)} strokeWidth={0.6} opacity="0.5" />
      ))}
    </g>
    {/* Dispersing seed 2 */}
    <g transform="translate(20, 20) rotate(-25)">
      <path d="M0 0 V-10" strokeWidth={1.5} opacity="0.6" />
      <circle cx="0" cy="-10" r="1" fill="currentColor" stroke="none" />
      {[-20, 0, 20].map(rot => (
        <line key={rot} x1="0" y1="-10" x2={6 * Math.sin(rot * Math.PI / 180)} y2={-10 - 6 * Math.cos(rot * Math.PI / 180)} strokeWidth={0.6} opacity="0.4" />
      ))}
    </g>
  </IconRenderer>
);

export const MetaAnnotation: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M20 10 H44 V34 L32 46 L20 34 V10 Z" strokeWidth={2} />
    <circle cx="32" cy="18" r="2" fill="currentColor" stroke="none" />
  </IconRenderer>
);

// --- OBSERVATION / DIAGNOSTICS ---

export const MetaMetric: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 54 V14" strokeWidth={2} />
    <g transform="translate(32, 40) scale(0.6)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
    <g transform="translate(32, 28) scale(0.8)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
    <g transform="translate(32, 14) scale(1.0)">
      <path d="M0 0 C8 -8 16 -16 8 -24 C0 -16 -4 -8 0 0 Z" />
    </g>
  </IconRenderer>
);

export const MetaTrace: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M10 10 C20 10 20 54 32 54 C44 54 44 10 54 10" strokeWidth={2} fill="none" opacity="0.3" />
    <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
    <circle cx="21" cy="32" r="2" fill="currentColor" stroke="none" />
    <circle cx="32" cy="54" r="2" fill="currentColor" stroke="none" />
    <circle cx="43" cy="32" r="2" fill="currentColor" stroke="none" />
    <circle cx="54" cy="10" r="2" fill="currentColor" stroke="none" />
  </IconRenderer>
);

export const MetaAlert: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="32" cy="34" r="14" strokeWidth={2.5} />
    <path d="M32 20 L30 28 L34 32 L32 40" strokeWidth={1.5} />
  </IconRenderer>
);

// --- REUSED PRIMITIVES & MISC ---

export const KindBytespace: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 10 V54" strokeWidth={2} />
    <rect x="36" y="16" width="10" height="6" rx="2" strokeWidth={1.5} />
    <rect x="18" y="26" width="10" height="6" rx="2" strokeWidth={1.5} />
    <rect x="36" y="36" width="10" height="6" rx="2" strokeWidth={1.5} />
    <rect x="18" y="46" width="10" height="6" rx="2" strokeWidth={1.5} />
    <path d="M32 19 H36 M28 29 H32 M32 39 H36 M28 49 H32" strokeWidth={1} opacity="0.4" />
    <circle cx="41" cy="19" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
    <circle cx="23" cy="29" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
  </IconRenderer>
);

export const ProcThread: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M16 54 C20 44 24 40 32 32 C40 24 34 18 42 12 C50 6 56 10 58 16" strokeWidth={3} fill="none" />
    <g transform="translate(32, 32) rotate(30)">
      <path d="M0 0 C3 -3 6 -6 3 -9 C0 -6 -1 -3 0 0 Z" fill="currentColor" stroke="none" opacity="0.6" />
    </g>
    <path d="M42 12 Q48 8 52 14" strokeWidth={1} opacity="0.4" fill="none" />
  </IconRenderer>
);

export const SvcScheduler: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <circle cx="32" cy="32" r="6" fill="currentColor" />
    {[0, 120, 240].map(rot => (
      <g key={rot} transform={`rotate(${rot} 32 32)`}>
        <path d="M32 12 C44 12 52 22 52 32" strokeWidth={2} fill="none" opacity="0.5" />
        <path d="M32 12 L38 8 M32 12 L26 8" strokeWidth={2} />
      </g>
    ))}
  </IconRenderer>
);

// --- NEW V0.5 EXTENSIONS ---

export const SvcCambium: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M32 10 C44 10 54 20 54 32 C54 44 44 54 32 54 C20 54 10 44 10 32 C10 20 20 10 32 10" strokeWidth={1} opacity="0.2" />
    <path d="M32 18 C42 18 48 24 48 32 C48 40 42 46 32 46 C22 46 16 40 16 32 C16 24 22 18 32 18" strokeWidth={4} />
    <circle cx="32" cy="32" r="3" fill="currentColor" stroke="none" />
    <path d="M32 18 V10 M54 32 H48" strokeWidth={1} opacity="0.3" />
  </IconRenderer>
);

export const SvcPhotosynthesis: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    <path d="M12 44 Q32 36 52 44" strokeWidth={2.5} />
    <g transform="translate(32, 44) rotate(-15)">
      <path d="M0 0 C4 -8 10 -16 4 -22 C-2 -16 -2 -8 0 0 Z" />
    </g>
    <circle cx="22" cy="18" r="2" fill="currentColor" stroke="none" />
    <circle cx="36" cy="12" r="2" fill="currentColor" stroke="none" />
    <circle cx="48" cy="18" r="2" fill="currentColor" stroke="none" opacity="0.6" />
  </IconRenderer>
);

/**
 * UiBloom - Floral Interaction Root
 * A massive, majestic blossom with a botanical stem base.
 * Petals are white-filled with a clear stroke.
 */
export const UiBloom: React.FC<IconProps> = (props) => (
  <IconRenderer {...props}>
    {/* Botanical Stem (Scene-style base) */}
    <path d="M32 36 V58" strokeWidth={3} opacity="0.7" />
    <path d="M32 48 Q26 44 24 46" strokeWidth={1.5} opacity="0.5" />
    <path d="M32 52 Q38 48 40 50" strokeWidth={1.5} opacity="0.5" />

    {/* Large organic petals filling the circle */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((rot, i) => (
      <g key={rot} transform={`rotate(${rot} 32 32) translate(0, -2)`}>
        <path 
          d="M0 0 C15 -10 25 -30 0 -40 C-25 -30 -15 -10 0 0 Z" 
          strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
          fill="#ffffff"
          stroke={props.color || "#1a1c1a"}
        />
        {/* Vein lines for extra floral detail */}
        <path d="M0 -5 L0 -25" strokeWidth={0.5} opacity="0.3" />
      </g>
    ))}
    
    {/* Prominent floral center (Stamen) */}
    <circle cx="32" cy="32" r="10" strokeWidth={2.5} fill="#ffffff" />
    <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" />
    
    {/* Stamen tips (pollen) */}
    {[0, 60, 120, 180, 240, 300].map(rot => (
      <circle 
        key={rot} 
        cx={32 + 7 * Math.cos(rot * Math.PI / 180)} 
        cy={32 + 7 * Math.sin(rot * Math.PI / 180)} 
        r="1.2" 
        fill="currentColor" 
        stroke="none"
      />
    ))}
  </IconRenderer>
);