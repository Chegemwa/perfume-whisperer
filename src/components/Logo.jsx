export default function Logo() {
  return (
    <svg viewBox="0 0 420 90" xmlns="http://www.w3.org/2000/svg" width="220" height="48">
      <defs>
        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{stopColor:'#9b59b6'}}/>
          <stop offset="20%" style={{stopColor:'#9b59b6'}}/>
          <stop offset="100%" style={{stopColor:'#C9922A'}}/>
        </linearGradient>
      </defs>
      <text x="12" y="30" fontFamily="'GFS Didot', serif" fontSize="22" fontStyle="italic" fontWeight="400" fill="url(#logoGrad)" letterSpacing="5">The</text>
      <text x="12" y="62" fontFamily="'GFS Didot', serif" fontSize="28" fontWeight="400" fill="url(#logoGrad)" letterSpacing="2">Perfume Whisperer</text>
      <text x="14" y="78" fontFamily="'GFS Didot', serif" fontSize="7.5" fill="#C9922A" letterSpacing="5">YOUR GO-TO PERFUME STORE</text>
    </svg>
  )
}