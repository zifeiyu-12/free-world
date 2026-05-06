export function Crosshair() {
  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      zIndex: 1000
    }}>
      <div style={{
        width: '20px',
        height: '20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          position: 'absolute',
          width: '2px',
          height: '20px',
          backgroundColor: 'white',
          opacity: 0.8
        }} />
        <div style={{
          position: 'absolute',
          width: '20px',
          height: '2px',
          backgroundColor: 'white',
          opacity: 0.8
        }} />
      </div>
    </div>
  )
}
