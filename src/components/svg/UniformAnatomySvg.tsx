import React from 'react';
import { UniformItem } from '../../types/curriculum';

interface UniformAnatomySvgProps {
  items: UniformItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const UniformAnatomySvg: React.FC<UniformAnatomySvgProps> = ({
  items,
  selectedId,
  onSelect,
}) => {
  return (
    <div className="relative w-full max-w-[380px] mx-auto select-none">
      <svg
        viewBox="0 0 320 440"
        role="img"
        aria-label="Interactive Uzbekistan Police Service Uniform Diagram"
        className="w-full h-auto drop-shadow-sm"
      >
        <defs>
          <linearGradient id="tunic-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A355B" />
            <stop offset="60%" stopColor="#0F2342" />
            <stop offset="100%" stopColor="#091529" />
          </linearGradient>
          <linearGradient id="shirt-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="brass-accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>

        {/* Subtle academic blueprint ring behind uniform */}
        <circle
          cx="160"
          cy="225"
          r="145"
          fill="none"
          stroke="currentColor"
          className="text-slate-200 dark:text-slate-800"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Peaked Service Cap */}
        <g>
          {/* Cap Crown */}
          <path
            d="M 108 42 Q 160 12 212 42 L 204 66 Q 160 72 116 66 Z"
            fill="url(#tunic-navy)"
            stroke="#091529"
            strokeWidth="1.5"
          />
          {/* Crimson Band */}
          <path
            d="M 116 61 Q 160 67 204 61 L 202 72 Q 160 78 118 72 Z"
            fill="#991B1B"
          />
          {/* Golden Chinstrap Cord */}
          <path
            d="M 120 71 Q 160 78 200 71"
            fill="none"
            stroke="url(#brass-accent)"
            strokeWidth="3"
          />
          {/* Visor */}
          <path
            d="M 118 72 Q 160 88 202 72 Q 160 77 118 72 Z"
            fill="#020617"
          />
          {/* Cockade Emblem */}
          <ellipse
            cx="160"
            cy="46"
            rx="9"
            ry="11"
            fill="url(#brass-accent)"
            stroke="#78350F"
            strokeWidth="1"
          />
          <circle cx="160" cy="46" r="4" fill="#0F2342" />
        </g>

        {/* Neck / Shirt Collar / Tie */}
        <path d="M 140 94 L 180 94 L 176 155 L 144 155 Z" fill="url(#shirt-blue)" />
        <path d="M 155 102 L 165 102 L 168 158 L 160 166 L 152 158 Z" fill="#091529" />

        {/* Service Tunic Torso & Sleeves */}
        <path
          d="M 136 96 L 74 114 L 44 252 L 74 260 L 94 166 L 96 332 L 224 332 L 226 166 L 246 260 L 276 252 L 246 114 L 184 96 L 160 164 Z"
          fill="url(#tunic-navy)"
          stroke="#071020"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Lapels */}
        <path
          d="M 136 96 L 118 136 L 138 144 L 160 164 Z"
          fill="#162F54"
          stroke="#0A1830"
          strokeWidth="1"
        />
        <path
          d="M 184 96 L 202 136 L 182 144 L 160 164 Z"
          fill="#162F54"
          stroke="#0A1830"
          strokeWidth="1"
        />

        {/* Collar Branch Tabs */}
        <polygon points="129,112 137,112 134,124 126,124" fill="url(#brass-accent)" />
        <polygon points="183,112 191,112 194,124 186,124" fill="url(#brass-accent)" />

        {/* Shoulder Boards (Left & Right) */}
        <g>
          <path
            d="M 134 97 L 82 111 L 84 124 L 136 111 Z"
            fill="#0A1830"
            stroke="#B91C1C"
            strokeWidth="1.4"
          />
          <line x1="88" y1="116" x2="128" y2="105" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="128" cy="105" r="2.6" fill="url(#brass-accent)" />
          <circle cx="105" cy="111" r="2.8" fill="url(#brass-accent)" />
          <circle cx="95" cy="114" r="2.8" fill="url(#brass-accent)" />

          <path
            d="M 186 97 L 238 111 L 236 124 L 184 111 Z"
            fill="#0A1830"
            stroke="#B91C1C"
            strokeWidth="1.4"
          />
          <line x1="232" y1="116" x2="192" y2="105" stroke="#B91C1C" strokeWidth="1.5" />
          <circle cx="192" cy="105" r="2.6" fill="url(#brass-accent)" />
          <circle cx="215" cy="111" r="2.8" fill="url(#brass-accent)" />
          <circle cx="225" cy="114" r="2.8" fill="url(#brass-accent)" />
        </g>

        {/* Breast Pockets */}
        <rect
          x="108"
          y="176"
          width="36"
          height="42"
          rx="2"
          fill="#12284A"
          stroke="#0A1830"
          strokeWidth="1.2"
        />
        <path d="M 108 176 L 144 176 L 140 190 L 126 194 L 112 190 Z" fill="#183460" />

        <rect
          x="176"
          y="176"
          width="36"
          height="42"
          rx="2"
          fill="#12284A"
          stroke="#0A1830"
          strokeWidth="1.2"
        />
        <path d="M 176 176 L 212 176 L 208 190 L 194 194 L 180 190 Z" fill="#183460" />

        {/* Right Chest ID Badge & Nameplate */}
        <rect x="178" y="160" width="32" height="8" rx="1.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="0.8" />
        <ellipse cx="194" cy="204" rx="8" ry="10" fill="url(#brass-accent)" stroke="#78350F" strokeWidth="0.8" />

        {/* Sleeve Chevron Emblem (Upper Left Arm - viewer's right) */}
        <path
          d="M 239 144 L 258 144 L 256 168 L 248 176 L 240 168 Z"
          fill="#0F2342"
          stroke="url(#brass-accent)"
          strokeWidth="1.6"
        />
        <circle cx="248" cy="157" r="4.5" fill="url(#brass-accent)" />

        {/* Front Center Brass Buttons */}
        {[178, 206, 234, 272].map((y) => (
          <circle
            key={y}
            cx="160"
            cy={y}
            r="3.8"
            fill="url(#brass-accent)"
            stroke="#78350F"
            strokeWidth="0.7"
          />
        ))}

        {/* Tactical Duty Belt & Buckle */}
        <rect x="95" y="246" width="130" height="16" rx="2" fill="#090D16" stroke="#1E293B" strokeWidth="1" />
        <rect
          x="148"
          y="243"
          width="24"
          height="22"
          rx="2"
          fill="url(#brass-accent)"
          stroke="#78350F"
          strokeWidth="1"
        />
        <rect x="104" y="244" width="18" height="22" rx="2" fill="#111827" stroke="#334155" strokeWidth="0.8" />
        <rect x="196" y="244" width="20" height="24" rx="2" fill="#111827" stroke="#334155" strokeWidth="0.8" />

        {/* Trousers Hint */}
        <path d="M 102 332 L 156 332 L 152 420 L 106 420 Z" fill="#0C1C36" />
        <path d="M 164 332 L 218 332 L 214 420 L 168 420 Z" fill="#0C1C36" />
        <line x1="103" y1="332" x2="107" y2="420" stroke="#B91C1C" strokeWidth="2.5" />
        <line x1="217" y1="332" x2="213" y2="420" stroke="#B91C1C" strokeWidth="2.5" />
      </svg>

      {/* Interactive Hotspot Pins */}
      {items.map((item, idx) => {
        const active = item.id === selectedId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-label={`Inspect ${item.name}`}
            style={{
              left: `${item.hotspotX}%`,
              top: `${item.hotspotY}%`,
            }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-semibold flex items-center justify-center transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer ${
              active
                ? 'bg-amber-500 text-slate-950 scale-115 shadow-lg ring-4 ring-amber-400/35'
                : 'bg-slate-900/90 dark:bg-slate-100/95 text-white dark:text-slate-950 hover:scale-110 border border-amber-400/70 shadow'
            }`}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );
};
