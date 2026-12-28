import { useId } from 'react'

const front =
  'M7,12 L31,12 Q34,12 35.6,14.8 L62.5,62.8 Q65,67.3 62.5,71.8 L54.5,86 Q50,94 45.5,86 L5.7,15 Q4,12 7,12 Z'
const back =
  'M93,12 L69,12 Q66,12 64.4,14.8 L35,67.3 L45.5,86 Q50,94 54.5,86 L94.3,15 Q96,12 93,12 Z'

export function Mark() {
  const id = useId()
  const frontFill = `${id}front`
  const backFill = `${id}back`
  const clip = `${id}clip`
  const blur = `${id}blur`
  return (
    <svg className="mark" viewBox="4 10 92 86" aria-hidden="true">
      <defs>
        <linearGradient id={frontFill} x1="10" y1="10" x2="62" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f1fab4" />
          <stop offset="0.45" stopColor="#c5d66a" />
          <stop offset="1" stopColor="#86a232" />
        </linearGradient>
        <linearGradient id={backFill} x1="90" y1="10" x2="40" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c79be0" />
          <stop offset="0.45" stopColor="#8a5c9e" />
          <stop offset="1" stopColor="#3f2a52" />
        </linearGradient>
        <filter id={blur} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <clipPath id={clip}>
          <path d={back} />
        </clipPath>
      </defs>
      <path d={back} fill={`url(#${backFill})`} />
      <g clipPath={`url(#${clip})`}>
        <path d={front} transform="translate(6 -1)" fill="#180e22" opacity="0.6" filter={`url(#${blur})`} />
      </g>
      <path d={front} fill={`url(#${frontFill})`} />
    </svg>
  )
}

export function Logo() {
  return (
    <span className="logo">
      <Mark />
      <span className="logo-word">VELORA</span>
    </span>
  )
}
