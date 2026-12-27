import type { CSSProperties } from 'react'

const TAPE_COLORS: Record<'blush' | 'sage' | 'lavender' | 'peach', string> = {
  blush: '#FFB8CA',
  sage: '#A8E3BD',
  lavender: '#CDBBFF',
  peach: '#FFE08A',
}

export function WashiTape({
  color = 'blush',
  className = '',
  style,
}: {
  color?: 'blush' | 'sage' | 'lavender' | 'peach'
  className?: string
  style?: CSSProperties
}) {
  return (
    <span
      aria-hidden="true"
      className={`kawaii-tape pointer-events-none block h-6 w-24 rounded-[5px] ${className}`}
      style={{ backgroundColor: TAPE_COLORS[color], ...style }}
    />
  )
}

export function CloudDoodle({
  className = 'w-28 h-16',
  color = '#FFFFFF',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg viewBox="0 0 120 68" fill="none" className={className} aria-hidden="true">
      <path
        d="M28 56h64c13 0 22-8.5 22-19 0-9.6-7.2-17.6-16.8-18.8C94.4 7.8 85 2 74 2c-10.2 0-18.9 5.9-22.7 14.5C47.7 14 43.2 12.6 38.4 12.6 26.8 12.6 17.5 21.8 17.5 33.2c0 .6 0 1.2.1 1.8C10.8 36.8 6 42.6 6 49.5 6 53.3 15.8 56 28 56z"
        fill={color}
        stroke="#59454A"
        strokeWidth="2"
        strokeOpacity="0.1"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function PawPrint({
  className = 'w-5 h-5',
  color = 'currentColor',
  style,
}: {
  className?: string
  color?: string
  style?: CSSProperties
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill={color}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M24 25.5c-5.2 0-9.6 3.7-9.6 8.3 0 3.5 2.5 5.4 5.4 5.4 1.8 0 2.9-.8 4.2-.8s2.4.8 4.2.8c2.9 0 5.4-1.9 5.4-5.4 0-4.6-4.4-8.3-9.6-8.3z" />
      <ellipse cx="12.2" cy="21.2" rx="4.2" ry="5.6" transform="rotate(-24 12.2 21.2)" />
      <ellipse cx="19.5" cy="13.8" rx="4" ry="5.5" transform="rotate(-8 19.5 13.8)" />
      <ellipse cx="28.5" cy="13.8" rx="4" ry="5.5" transform="rotate(8 28.5 13.8)" />
      <ellipse cx="35.8" cy="21.2" rx="4.2" ry="5.6" transform="rotate(24 35.8 21.2)" />
    </svg>
  )
}

export function DaisyDoodle({
  className = 'w-8 h-8',
  petalColor = '#FFFBF4',
  centerColor = '#E7C185',
}: {
  className?: string
  petalColor?: string
  centerColor?: string
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g stroke="#665850" strokeWidth="1.2" strokeOpacity="0.45">
        <ellipse cx="24" cy="11" rx="5.2" ry="8" fill={petalColor} />
        <ellipse cx="24" cy="37" rx="5.2" ry="8" fill={petalColor} />
        <ellipse cx="11" cy="24" rx="8" ry="5.2" fill={petalColor} />
        <ellipse cx="37" cy="24" rx="8" ry="5.2" fill={petalColor} />
        <ellipse
          cx="14.8"
          cy="14.8"
          rx="5"
          ry="7.6"
          transform="rotate(-45 14.8 14.8)"
          fill={petalColor}
        />
        <ellipse
          cx="33.2"
          cy="33.2"
          rx="5"
          ry="7.6"
          transform="rotate(-45 33.2 33.2)"
          fill={petalColor}
        />
        <ellipse
          cx="33.2"
          cy="14.8"
          rx="5"
          ry="7.6"
          transform="rotate(45 33.2 14.8)"
          fill={petalColor}
        />
        <ellipse
          cx="14.8"
          cy="33.2"
          rx="5"
          ry="7.6"
          transform="rotate(45 14.8 33.2)"
          fill={petalColor}
        />
      </g>
      <circle cx="24" cy="24" r="5.6" fill={centerColor} stroke="#665850" strokeWidth="1" strokeOpacity="0.4" />
    </svg>
  )
}

export function BotanicalSprig({ className = 'w-20 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 68" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 58C26 42 48 29 88 12"
        stroke="#6E876C"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
      <path
        d="M28 45C24 35 28 28 35 26C36 35 33 41 28 45Z"
        fill="#D4E0D2"
        stroke="#6E876C"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M36 40C43 44 50 42 54 36C46 34 40 36 36 40Z"
        fill="#D4E0D2"
        stroke="#6E876C"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M52 29C49 20 53 14 59 12C60 20 57 26 52 29Z"
        fill="#D4E0D2"
        stroke="#6E876C"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M61 24C67 28 74 26 78 20C70 18 65 20 61 24Z"
        fill="#D4E0D2"
        stroke="#6E876C"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <circle cx="88" cy="12" r="3" fill="#F0D4D8" stroke="#6E876C" strokeWidth="1" strokeOpacity="0.45" />
    </svg>
  )
}

export function TinyHeartDoodle({
  className = 'w-4 h-4',
  color = '#D89EA7',
  filled = false,
}: {
  className?: string
  color?: string
  filled?: boolean
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 20.5S4.2 15.2 3.2 9.8C2.5 6.4 4.8 4 7.7 4c1.9 0 3.3 1.1 4.3 2.5C13 5.1 14.4 4 16.3 4c2.9 0 5.2 2.4 4.5 5.8-1 5.4-8.8 10.7-8.8 10.7z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SparkleStar({
  className = 'w-5 h-5',
  color = '#C9B182',
}: {
  className?: string
  color?: string
}) {
  return (
    <svg viewBox="0 0 24 24" fill={color} className={className} aria-hidden="true">
      <path d="M12 2l2.1 7.2L21.5 12l-7.4 2.8L12 22l-2.1-7.2L2.5 12l7.4-2.8L12 2z" />
    </svg>
  )
}

export function CurlyArrow({ className = 'w-14 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 34C20 12 42 8 62 18"
        stroke="#665850"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="3 3"
        strokeOpacity="0.65"
      />
      <path
        d="M54 11l9 7-10 4"
        stroke="#665850"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.65"
      />
    </svg>
  )
}

export function MemoryDoodleIcon({
  icon,
  className = 'w-11 h-11',
}: {
  icon:
    | 'chicken'
    | 'door'
    | 'rug'
    | 'rollover'
    | 'moon'
    | 'heart'
    | 'sun'
    | 'neeni'
    | 'bread'
    | 'water'
    | 'papa'
  className?: string
}) {
  switch (icon) {
    case 'chicken':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M27.5 10.5c5.8 0 10.5 4.4 10.5 9.8 0 5.6-4.9 10.1-10.7 9.9-2.8-.1-4.8-1-6.5.7l-4.5 4.4a3.2 3.2 0 11-4.5-4.5l4.4-4.5c1.7-1.7.8-3.7.7-6.5-.1-5.2 4.9-9.3 10.6-9.3z"
            fill="#F1C9A8"
            stroke="#5C4435"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="10.8" cy="36.6" r="3" fill="#FFFBF4" stroke="#5C4435" strokeWidth="1.6" />
          <circle cx="14.2" cy="39.2" r="2.6" fill="#FFFBF4" stroke="#5C4435" strokeWidth="1.6" />
          <path d="M26 16c3.2 0 5.5 2.1 5.8 4.8" stroke="#FFFBF4" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'door':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="7" width="24" height="34" rx="2.5" fill="#D4E0D2" stroke="#4D5F4B" strokeWidth="1.7" />
          <rect x="16" y="11" width="16" height="10" rx="1.5" fill="#FAF6EE" stroke="#4D5F4B" strokeWidth="1.3" />
          <rect x="16" y="25" width="16" height="12" rx="1.5" fill="#E8EFE7" stroke="#4D5F4B" strokeWidth="1.3" />
          <circle cx="31.5" cy="24.5" r="2.2" fill="#D79C79" stroke="#4D5F4B" strokeWidth="1.2" />
          <path d="M8 41h32" stroke="#4D5F4B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case 'rug':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="9" y="15" width="30" height="19" rx="3" fill="#F0D4D8" stroke="#66504A" strokeWidth="1.7" />
          <rect x="13.5" y="19.5" width="21" height="10" rx="1.5" fill="#FAF6EE" stroke="#66504A" strokeWidth="1.2" strokeDasharray="2.5 2" />
          <path d="M6 19h3M6 24.5h3M6 30h3M39 19h3M39 24.5h3M39 30h3" stroke="#66504A" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="24" cy="24.5" r="2.4" fill="#D89EA7" />
        </svg>
      )
    case 'rollover':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 23c0-7.2 5.8-13 13-13 5.2 0 9.7 3 11.8 7.5"
            stroke="#7B6E9B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M36 10.5l.6 7.5-7.4-1.5"
            stroke="#7B6E9B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M37 25c0 7.2-5.8 13-13 13-5.2 0-9.7-3-11.8-7.5"
            stroke="#7B6E9B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M12 37.5l-.6-7.5 7.4 1.5"
            stroke="#7B6E9B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="24" r="3" fill="#DDD6EC" stroke="#7B6E9B" strokeWidth="1.4" />
        </svg>
      )
    case 'moon':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M31.5 29.8A11.5 11.5 0 0118.2 12.2a12 12 0 1013.3 17.6z"
            fill="#F7E9C4"
            stroke="#6F6390"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M31 11l1.1 2.8L35 15l-2.9 1.2L31 19l-1.1-2.8L27 15l2.9-1.2L31 11z" fill="#8C7FAD" />
          <circle cx="38" cy="21" r="1.5" fill="#8C7FAD" />
        </svg>
      )
    case 'heart':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 38.5S10 29.2 8.2 19.6C7.1 13.7 11.1 9.5 16.2 9.5c3.2 0 5.9 1.8 7.8 4.4 1.9-2.6 4.6-4.4 7.8-4.4 5.1 0 9.1 4.2 8 10.1C38 29.2 24 38.5 24 38.5z"
            fill="#F0D4D8"
            stroke="#A16570"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M16 15.2c-2.2.6-3.4 2.5-3.4 4.7" stroke="#FFFBF4" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="9" fill="#F8DF9C" stroke="#A67C3A" strokeWidth="1.7" />
          <path
            d="M24 7v4.5M24 36.5V41M7 24h4.5M36.5 24H41M12 12l3.2 3.2M32.8 32.8L36 36M36 12l-3.2 3.2M15.2 32.8L12 36"
            stroke="#A67C3A"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'neeni':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14.5 32h19.2c4.1 0 7.3-3 7.3-6.8 0-3.5-2.6-6.3-6-6.7-.9-4.5-4.8-7.8-9.5-7.8-4.5 0-8.2 3-9.3 7.1C12.2 18.2 9 21.3 9 25.2 9 29 11.5 32 14.5 32z"
            fill="#E7E1F4"
            stroke="#6F6390"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M18 11l3-1-2.5 3.5h3" stroke="#6F6390" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M29 36.5l2.5-1-2 3h2.5" stroke="#6F6390" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'bread':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 21c-3.3 0-5.5-2.4-5.5-5.3 0-3.4 3.4-6.2 8.2-6.2h14.6c4.8 0 8.2 2.8 8.2 6.2 0 2.9-2.2 5.3-5.5 5.3v13.5a3.5 3.5 0 01-3.5 3.5H17.5a3.5 3.5 0 01-3.5-3.5V21z"
            fill="#F4E1C3"
            stroke="#7A5A3A"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M17 19v13.5a2 2 0 002 2h10a2 2 0 002-2V19"
            stroke="#D7B283"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="20.5" cy="24.5" r="1.2" fill="#C49A6C" />
          <circle cx="27.5" cy="27.5" r="1.1" fill="#C49A6C" />
          <circle cx="24" cy="21" r="1" fill="#C49A6C" />
        </svg>
      )
    case 'water':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M21 10.5C21 10.5 11.5 22 11.5 28.5a9.5 9.5 0 0019 0C30.5 22 21 10.5 21 10.5z"
            fill="#DCEAF2"
            stroke="#5C7C91"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 27.5c0 2.5 1.5 4.4 3.6 4.8"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M34.5 14s-4.5 5.6-4.5 8.8a4.5 4.5 0 009 0C39 19.6 34.5 14 34.5 14z"
            fill="#E8F2F7"
            stroke="#5C7C91"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'papa':
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 34c4-11 11-18 22-18"
            stroke="#B47664"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <path
            d="M27 11l6.5 5L27 21"
            stroke="#B47664"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="35.5" cy="16" r="4.5" fill="#F5DCCB" stroke="#B47664" strokeWidth="1.5" />
          <path
            d="M37 29.5c0 2.5-3.2 4.5-3.2 4.5s-3.2-2-3.2-4.5a1.8 1.8 0 013.2-1 1.8 1.8 0 013.2 1z"
            fill="#F0D4D8"
            stroke="#A16570"
            strokeWidth="1.1"
          />
        </svg>
      )
  }
}

/* Cute dog-world decorative doodles (bones, collar tags, stitched paw dividers, Dabbi spots) */

export function BoneDoodle({
  className = 'w-11 h-6',
  fill = '#FFF8EE',
  stroke = '#665850',
}: {
  className?: string
  fill?: string
  stroke?: string
}) {
  return (
    <svg viewBox="0 0 64 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M15 11.2a5.5 5.5 0 11-3.8 9.2A5.5 5.5 0 1118 22.8h28a5.5 5.5 0 116.8-2.4A5.5 5.5 0 1149 11.2c-.8.4-1.8.6-3 .6H18c-1.2 0-2.2-.2-3-.6z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.1"
        strokeOpacity="0.45"
        strokeLinejoin="round"
      />
      <path d="M21 15.5h22" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.18" />
    </svg>
  )
}

export function DabbiSpotBlob({
  className = 'w-24 h-20',
  color = '#3A332F',
  opacity = 0.06,
}: {
  className?: string
  color?: string
  opacity?: number
}) {
  return (
    <svg viewBox="0 0 120 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 14C56 4 92 12 104 34c11 20 6 48-15 56-22 9-58 7-72-12-13-17-9-50 19-64z"
        fill={color}
        fillOpacity={opacity}
      />
    </svg>
  )
}

export function CollarTag({ label = 'goodest boy' }: { label?: string }) {
  return (
    <div
      aria-hidden="true"
      className="hover-wag inline-flex flex-col items-center select-none"
    >
      <span className="h-3.5 w-3.5 rounded-full border-2 border-[#C79B59] bg-transparent shadow-xs" />
      <div className="-mt-1 flex items-center gap-1.5 rounded-full border-2 border-[#C79B59]/75 bg-gradient-to-b from-[#FFF3D1] to-[#F4D99E] px-3.5 py-1.5 shadow-[0_6px_14px_-6px_rgba(44,38,35,0.28)]">
        <PawPrint className="h-3.5 w-3.5 text-[#7A5622]" />
        <span className="font-hand text-lg leading-none font-bold text-[#5A3F19]">
          {label}
        </span>
      </div>
    </div>
  )
}

export function ClothespinDoodle({ className = 'w-5 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 40" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="2" width="12" height="34" rx="3" fill="#E9CFA8" stroke="#8C6B43" strokeWidth="1.5" />
      <line x1="12" y1="2" x2="12" y2="36" stroke="#B59062" strokeWidth="1.2" />
      <rect x="4" y="14" width="16" height="5" rx="2" fill="#B6BDC2" stroke="#6E767D" strokeWidth="1.2" />
    </svg>
  )
}

export function PawRibbonDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-md items-center justify-center gap-3 px-6 py-2 opacity-75 ${className}`}
    >
      <span className="h-0 flex-1 border-t-2 border-dashed border-cocoa/25" />
      <PawPrint className="h-3.5 w-3.5 -rotate-12 text-pink-deep" />
      <BoneDoodle className="h-5 w-10" fill="#FFFFFF" stroke="#59454A" />
      <PawPrint className="h-3.5 w-3.5 rotate-12 text-mint-deep" />
      <span className="h-0 flex-1 border-t-2 border-dashed border-cocoa/25" />
    </div>
  )
}

export function ScallopEdge({
  color = '#F6EFE3',
  flip = false,
}: {
  color?: string
  flip?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-5 w-full overflow-hidden leading-none sm:h-6 ${
        flip ? 'rotate-180' : ''
      }`}
    >
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <path
          d="M0,32 L0,16 Q25,0 50,16 T100,16 T150,16 T200,16 T250,16 T300,16 T350,16 T400,16 T450,16 T500,16 T550,16 T600,16 T650,16 T700,16 T750,16 T800,16 T850,16 T900,16 T950,16 T1000,16 T1050,16 T1100,16 T1150,16 T1200,16 L1200,32 Z"
          fill={color}
        />
      </svg>
    </div>
  )
}
