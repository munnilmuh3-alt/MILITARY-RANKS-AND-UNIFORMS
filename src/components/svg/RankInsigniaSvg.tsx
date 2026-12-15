import React, { useId } from 'react';
import { PoliceRank } from '../../types/curriculum';

interface RankInsigniaSvgProps {
  rank: PoliceRank;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const StarShape: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  gradId: string;
  isGeneral?: boolean;
}> = ({ cx, cy, radius, gradId, isGeneral = false }) => {
  const points: string[] = [];
  const innerRadius = radius * 0.42;
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? radius : innerRadius;
    points.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }

  return (
    <g>
      {/* Subtle drop shadow for metallic depth */}
      <polygon
        points={points.join(' ')}
        transform="translate(0.8, 1.4)"
        fill="rgba(0,0,0,0.45)"
      />
      <polygon
        points={points.join(' ')}
        fill={`url(#${gradId})`}
        stroke={isGeneral ? '#92400E' : '#78350F'}
        strokeWidth={isGeneral ? 1.1 : 0.75}
        strokeLinejoin="round"
      />
      {/* Faceted inner highlight */}
      <circle
        cx={cx}
        cy={cy}
        r={radius * 0.18}
        fill="#FEF3C7"
        opacity={0.75}
      />
    </g>
  );
};

export const RankInsigniaSvg: React.FC<RankInsigniaSvgProps> = ({
  rank,
  className = '',
  size = 'md',
}) => {
  const uid = useId().replace(/:/g, '');
  const navyGradId = `navy-${uid}`;
  const goldGradId = `gold-${uid}`;
  const weaveId = `weave-${uid}`;
  const generalBraidId = `braid-${uid}`;

  const dimensions =
    size === 'sm'
      ? 'w-14 h-32'
      : size === 'lg'
        ? 'w-28 h-64'
        : 'w-20 h-44';

  const isGeneral = rank.tier === 'general';
  const pipingHex = rank.pipingColor === 'gold' ? '#D97706' : '#B91C1C';

  // Star positioning inside 100 x 220 coordinate system
  const renderStars = () => {
    if (rank.starsCount === 0) return null;

    if (isGeneral) {
      if (rank.starsCount === 1) {
        return (
          <StarShape
            cx={50}
            cy={124}
            radius={19}
            gradId={goldGradId}
            isGeneral
          />
        );
      }
      if (rank.starsCount === 2) {
        return (
          <>
            <StarShape cx={50} cy={156} radius={17} gradId={goldGradId} isGeneral />
            <StarShape cx={50} cy={96} radius={17} gradId={goldGradId} isGeneral />
          </>
        );
      }
      return (
        <>
          <StarShape cx={50} cy={172} radius={15} gradId={goldGradId} isGeneral />
          <StarShape cx={50} cy={126} radius={15} gradId={goldGradId} isGeneral />
          <StarShape cx={50} cy={80} radius={15} gradId={goldGradId} isGeneral />
        </>
      );
    }

    if (rank.tier === 'junior_officer') {
      const r = 10.5;
      if (rank.starsCount === 1) {
        return <StarShape cx={50} cy={138} radius={r} gradId={goldGradId} />;
      }
      if (rank.starsCount === 2) {
        return (
          <>
            <StarShape cx={31} cy={156} radius={r} gradId={goldGradId} />
            <StarShape cx={69} cy={156} radius={r} gradId={goldGradId} />
          </>
        );
      }
      if (rank.starsCount === 3) {
        return (
          <>
            <StarShape cx={31} cy={162} radius={r} gradId={goldGradId} />
            <StarShape cx={69} cy={162} radius={r} gradId={goldGradId} />
            <StarShape cx={50} cy={112} radius={r} gradId={goldGradId} />
          </>
        );
      }
      if (rank.starsCount === 4) {
        return (
          <>
            <StarShape cx={31} cy={166} radius={r} gradId={goldGradId} />
            <StarShape cx={69} cy={166} radius={r} gradId={goldGradId} />
            <StarShape cx={50} cy={122} radius={r} gradId={goldGradId} />
            <StarShape cx={50} cy={78} radius={r} gradId={goldGradId} />
          </>
        );
      }
    }

    if (rank.tier === 'senior_officer') {
      const r = 14;
      if (rank.starsCount === 1) {
        return <StarShape cx={50} cy={126} radius={r} gradId={goldGradId} />;
      }
      if (rank.starsCount === 2) {
        return (
          <>
            <StarShape cx={31} cy={156} radius={r} gradId={goldGradId} />
            <StarShape cx={69} cy={156} radius={r} gradId={goldGradId} />
          </>
        );
      }
      if (rank.starsCount === 3) {
        return (
          <>
            <StarShape cx={30} cy={164} radius={r} gradId={goldGradId} />
            <StarShape cx={70} cy={164} radius={r} gradId={goldGradId} />
            <StarShape cx={50} cy={108} radius={r} gradId={goldGradId} />
          </>
        );
      }
    }

    return null;
  };

  return (
    <svg
      viewBox="0 0 100 220"
      role="img"
      aria-label={`${rank.englishTitle} (${rank.uzbekTitle}) shoulder board insignia`}
      className={`${dimensions} select-none drop-shadow-md ${className}`}
    >
      <defs>
        <linearGradient id={navyGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#162E52" />
          <stop offset="55%" stopColor="#0E203C" />
          <stop offset="100%" stopColor="#091529" />
        </linearGradient>

        <linearGradient id={goldGradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="45%" stopColor="#EAB308" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>

        <pattern
          id={weaveId}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 3 L 3 0 L 6 3 L 3 6 Z"
            fill="rgba(255,255,255,0.035)"
          />
        </pattern>

        <pattern
          id={generalBraidId}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="14" height="14" fill="#9A7222" />
          <path
            d="M 0 7 L 7 0 L 14 7 L 7 14 Z"
            fill="#D4A237"
            opacity="0.7"
          />
          <path
            d="M 2 7 L 7 2 L 12 7 L 7 12 Z"
            fill="#F3D06B"
            opacity="0.45"
          />
        </pattern>
      </defs>

      {/* Outer Piping Outline (Shoulder Board Tapered Pentagon) */}
      <path
        d="M 21 18 L 50 7 L 79 18 L 87 205 Q 87 212 80 212 L 20 212 Q 13 212 13 205 Z"
        fill={pipingHex}
      />

      {/* Inner Cloth Field */}
      <path
        d="M 25 22 L 50 12 L 75 22 L 82 203 Q 82 207 78 207 L 22 207 Q 18 207 18 203 Z"
        fill={isGeneral ? `url(#${generalBraidId})` : `url(#${navyGradId})`}
      />

      {/* Fabric texture overlay */}
      {!isGeneral && (
        <path
          d="M 25 22 L 50 12 L 75 22 L 82 203 Q 82 207 78 207 L 22 207 Q 18 207 18 203 Z"
          fill={`url(#${weaveId})`}
        />
      )}

      {/* Longitudinal Stripes for Junior (1) and Senior (2) Officers */}
      {rank.stripesCount === 1 && (
        <rect
          x="47.5"
          y="22"
          width="5"
          height="184"
          fill="#B91C1C"
          opacity="0.92"
        />
      )}
      {rank.stripesCount === 2 && (
        <>
          <rect
            x="33"
            y="22"
            width="4.5"
            height="184"
            fill="#B91C1C"
            opacity="0.92"
          />
          <rect
            x="62.5"
            y="22"
            width="4.5"
            height="184"
            fill="#B91C1C"
            opacity="0.92"
          />
        </>
      )}

      {/* Transverse Sergeant Bars */}
      {rank.chevronBars === 2 && (
        <>
          <rect x="23" y="88" width="54" height="10" rx="1.5" fill={`url(#${goldGradId})`} />
          <rect x="23" y="105" width="54" height="10" rx="1.5" fill={`url(#${goldGradId})`} />
        </>
      )}
      {rank.chevronBars === 3 && (
        <>
          <rect x="23" y="80" width="54" height="9.5" rx="1.5" fill={`url(#${goldGradId})`} />
          <rect x="23" y="96" width="54" height="9.5" rx="1.5" fill={`url(#${goldGradId})`} />
          <rect x="23" y="112" width="54" height="9.5" rx="1.5" fill={`url(#${goldGradId})`} />
        </>
      )}
      {rank.chevronBars === 4 && (
        <rect
          x="22"
          y="88"
          width="56"
          height="24"
          rx="2"
          fill={`url(#${goldGradId})`}
        />
      )}

      {/* Top Brass Fastening Button */}
      <circle
        cx="50"
        cy="34"
        r="8.5"
        fill="rgba(0,0,0,0.4)"
        transform="translate(0, 1.2)"
      />
      <circle
        cx="50"
        cy="34"
        r="8.5"
        fill={`url(#${goldGradId})`}
        stroke="#78350F"
        strokeWidth="0.9"
      />
      <circle
        cx="50"
        cy="34"
        r="5.2"
        fill="none"
        stroke="#92400E"
        strokeWidth="0.7"
        opacity="0.6"
      />

      {/* Stars */}
      {renderStars()}

      {/* Bottom Stitch Line */}
      <line
        x1="23"
        y1="201"
        x2="77"
        y2="201"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
    </svg>
  );
};
