/** Hand-made, logo-free Montréal street motifs (flat print style, charcoal outline). */
import { SVGProps } from 'react'
type P = SVGProps<SVGSVGElement>
const o = { stroke: 'currentColor', strokeWidth: 3, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

export const Cone = (p: P) => (
  <svg viewBox="0 0 80 100" {...p}>
    <path d="M40 8 62 82H18Z" fill="#F16A52" {...o} />
    <path d="M30 40h20l4 14H26Z" fill="#F8F3E8" {...o} />
    <path d="M23 64h34l3 10H20Z" fill="#F8F3E8" {...o} />
    <rect x="8" y="82" width="64" height="10" rx="2" fill="#F16A52" {...o} />
  </svg>
)
export const Hydrant = (p: P) => (
  <svg viewBox="0 0 80 110" {...p}>
    <path d="M22 34a18 18 0 0 1 36 0Z" fill="#F16A52" {...o} />
    <rect x="34" y="8" width="12" height="10" rx="2" fill="#F6D66B" {...o} />
    <rect x="18" y="34" width="44" height="8" rx="2" fill="#F6D66B" {...o} />
    <rect x="24" y="42" width="32" height="50" fill="#F16A52" {...o} />
    <rect x="10" y="56" width="14" height="14" rx="3" fill="#F6D66B" {...o} />
    <rect x="56" y="56" width="14" height="14" rx="3" fill="#F6D66B" {...o} />
    <rect x="16" y="92" width="48" height="10" rx="2" fill="#F16A52" {...o} />
  </svg>
)
export const Bike = (p: P) => (
  <svg viewBox="0 0 140 90" {...p}>
    <circle cx="32" cy="62" r="22" fill="none" {...o} />
    <circle cx="108" cy="62" r="22" fill="none" {...o} />
    <path d="M32 62 56 30h40l12 32M56 30l20 32h32M76 62 96 30" fill="none" {...o} />
    <path d="M50 22h18" {...o} />
    <path d="M94 18c6-4 14-4 18 0" fill="none" {...o} />
    <path d="M60 30 66 52" stroke="#2547C7" strokeWidth="9" strokeLinecap="round" />
    <rect x="98" y="34" width="22" height="12" rx="3" fill="#F16A52" {...o} />
  </svg>
)
export const ParkingSign = (p: P) => (
  <svg viewBox="0 0 70 120" {...p}>
    <rect x="31" y="56" width="8" height="60" fill="#5B5852" {...o} />
    <rect x="8" y="6" width="54" height="62" rx="6" fill="#fff" {...o} />
    <text x="35" y="50" textAnchor="middle" fontFamily="Instrument Sans, sans-serif" fontWeight="700" fontSize="40" fill="#2547C7">P</text>
    <path d="M14 60h42" stroke="#F16A52" strokeWidth="4" />
  </svg>
)
export const Lamp = (p: P) => (
  <svg viewBox="0 0 70 140" {...p}>
    <path d="M35 40v94M24 134h22" fill="none" {...o} />
    <path d="M35 40c0-14 20-14 22 0" fill="none" {...o} />
    <path d="M18 18h34l-6 22H24Z" fill="#F6D66B" {...o} />
    <path d="M24 18l11-10 11 10" fill="#252525" {...o} />
  </svg>
)
export const Mailbox = (p: P) => (
  <svg viewBox="0 0 80 110" {...p}>
    <path d="M14 30a26 22 0 0 1 52 0v62H14Z" fill="#F16A52" {...o} />
    <rect x="24" y="36" width="32" height="6" rx="2" fill="#252525" />
    <rect x="22" y="56" width="36" height="20" rx="2" fill="#F8F3E8" {...o} />
    <rect x="10" y="92" width="60" height="10" rx="2" fill="#5B5852" {...o} />
  </svg>
)
export const Fence = (p: P) => (
  <svg viewBox="0 0 160 90" {...p}>
    <rect x="10" y="10" width="140" height="58" fill="none" {...o} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${24 + i * 14} 10v58`} stroke="currentColor" strokeWidth="1.5" />)}
    {Array.from({ length: 3 }, (_, i) => <path key={i} d={`M10 ${26 + i * 14}h140`} stroke="currentColor" strokeWidth="1.5" />)}
    <circle cx="80" cy="39" r="15" fill="#F16A52" {...o} />
    <rect x="18" y="68" width="22" height="14" fill="#F6D66B" {...o} />
    <rect x="120" y="68" width="22" height="14" fill="#F6D66B" {...o} />
  </svg>
)
export const Arrow = (p: P) => (
  <svg viewBox="0 0 120 70" fill="none" {...p}>
    <path d="M6 58C30 18 70 8 104 22" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M90 10l16 12-18 8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
export const Scribble = (p: P) => (
  <svg viewBox="0 0 200 70" fill="none" preserveAspectRatio="none" {...p}>
    <path d="M14 38C10 14 70 6 120 8s76 12 70 30-70 26-112 24S8 54 22 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
)
export const Spark = (p: P) => (
  <svg viewBox="0 0 40 40" {...p}>
    <path d="M20 2l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" fill="currentColor" />
  </svg>
)

export const motifFor: Record<string, (p: P) => JSX.Element> = {
  bixi_bike: Bike, bixi_station: Bike, traffic_cone: Cone, hydrant: Hydrant, parking_sign: ParkingSign,
  mailbox: Mailbox, construction_fence: Fence, street_lamp: Lamp,
}
