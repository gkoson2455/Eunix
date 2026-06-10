import { ImageResponse } from 'next/og'

export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: '#0c0a09', 
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 900,
          fontFamily: 'sans-serif',
          letterSpacing: '-1px',
          borderRadius: '20%', 
        }}
      >
        <span style={{ color: '#ffffff' }}>E</span>
        <span style={{ color: '#D9FF5F' }}>.X</span>
      </div>
    ),
    {
      ...size,
    }
  )
}