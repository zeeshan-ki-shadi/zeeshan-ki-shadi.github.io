/** Double gold frame with notched corners, sized to the 1024 x 1536 card. */
export function GoldFrame() {
  return (
    <svg className="invite-frame" viewBox="0 0 1024 1536" fill="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M62 26H962C962 46 978 62 998 62V1474C978 1474 962 1490 962 1510H62C62 1490 46 1474 26 1474V62C46 62 62 46 62 26Z"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        pathLength={1}
        d="M72 40H952C956 58 966 68 984 72V1464C966 1468 956 1478 952 1496H72C68 1478 58 1468 40 1464V72C58 68 68 58 72 40Z"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.75"
      />
    </svg>
  )
}

export function HeartDivider() {
  return (
    <svg className="invite-heart-divider" viewBox="0 0 400 44" fill="none" aria-hidden="true">
      <path d="M6 22h128c22 0 30-12 44-6M394 22H266c-22 0-30-12-44-6" stroke="currentColor" strokeWidth="2" />
      <path d="M40 28h100c20 0 30-2 40 6M360 28H260c-20 0-30-2-40 6" stroke="currentColor" strokeWidth="1" />
      <path
        d="M200 38c-34-18-26-36-12-33 7 1 10 6 12 10 2-4 5-9 12-10 14-3 22 15-12 33Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const icons = {
  date: 'M7 3v4M17 3v4M4 6h16v15H4zM4 10h16M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01',
  venue: 'M12 21s6.5-6.4 6.5-11.2a6.5 6.5 0 1 0-13 0C5.500 14.600 12 21 12 21ZM12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z',
  time: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3.500 2',
}

export function DetailIcon({ name }: { name: keyof typeof icons }) {
  return (
    <span className="invite-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d={icons[name]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
