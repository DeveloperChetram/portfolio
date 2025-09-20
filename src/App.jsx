import DotGrid from './components/DotGrid';
import React from 'react'
import SlideInNotifications from './components/SlideInNotifications'


const App = () => {
  return (

<div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
  <DotGrid
    dotSize={5}
    gap={15}
    baseColor="#1A1A1A"
    activeColor="#09D679"
    proximity={100}
    shockRadius={150}
    shockStrength={6}
    resistance={350}
    returnDuration={1}
  />
  <SlideInNotifications />
</div>
  )
}

export default App