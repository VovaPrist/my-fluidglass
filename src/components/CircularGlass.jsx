// src/components/CircularGlass.jsx
import FluidGlass from './FluidGlass';
import React from 'react';

export default function CircularGlass() {
  return (
    <div class="header"
  style={{
    width: '88vw',         // width of the header
    height: '13vh',        // height of the header
    borderRadius: '50px',  // rounded corners
    overflow: 'hidden',    // clip overflow
    position: 'sticky', // make it sticky
    top: '2vh',           // adjust top position
  }}
>
  <FluidGlass
    mode="lens"
    lensProps={{
      scale: [10, 5, 1],       // overall scale, fine-tune for visibility
      ior: 1.15,
      thickness: 0.05,
      chromaticAberration: 0.1,
      anisotropy: 0.01,
      followPointer: false
    }}
  />
</div>

  );
}
