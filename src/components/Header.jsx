// src/components/Header.jsx
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import GlassSurface from './GlassSurface';
import ASCIIText from './AsciiText';
import './GlassSurface.css';

export default function Header() {
  const [wavesOn, setWavesOn] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // toggle but ignore clicks that are on interactive elements (links, buttons, inputs).
  const handleGlassClick = (e) => {
    // If click originates from an interactive element, do nothing.
    if (e.target.closest && e.target.closest('a, button, input, textarea, select, [data-no-toggle]')) {
      return;
    }
    setIsOpen((v) => !v);
  };

  return createPortal(
    <div
      className="glass-header-wrapper"
      style={{
        position: 'fixed',
        top: '2vh',
        left: '50%',
        transform: 'translateX(0%)',
        zIndex: 2147483647,
        pointerEvents: 'auto'
      }}
    >
      <GlassSurface
        width="88vw"
        height={isOpen ? '30vh' : '13vh'}
        borderRadius={50}
        className="glass-header"
        style={{
          /* keep GlassSurface relative so wrapper controls fixed positioning */
          position: 'relative',
          width: '88vw',
          transition: 'height 0.5s cubic-bezier(.2,.9,.2,1), transform 0.2s',
          overflow: 'hidden',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: 'translateX(-50%)',
        }}
        onClick={handleGlassClick}
      >
        {/* top row (keeps items centered) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-evenly',
            width: '100%',
            height: '13vh',
            padding: '0 2rem',
            boxSizing: 'border-box',
            pointerEvents: 'auto',
          }}
        >
          <h2 className="header-text" style={{ color: 'white', margin: 0 }}>Products</h2>

          {/* icon wrapper */}
          <div
            style={{
              cursor: 'pointer',
              display: 'inline-flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '56px',
              height: '56px',
              transformOrigin: 'center',
              transition: 'transform 0.22s ease'
            }}
            onMouseEnter={e => {
              setWavesOn(false);
              e.currentTarget.style.transform = 'scale(1.18)';
            }}
            onMouseLeave={e => {
              setWavesOn(false);
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <ASCIIText
              text=""
              enableWaves={wavesOn}
              asciiFontSize={1.8}
              style={{ color: 'white', display: 'inline-block' }}
            />
          </div>

          <h2 className="header-text" style={{ color: 'white', margin: 0 }}>Demo</h2>
        </div>

        {/* extra content that appears when header is open */}
        {/* <div
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: isOpen ? '12px 2rem' : '0 2rem',
            opacity: isOpen ? 1 : 0,
            maxHeight: isOpen ? '240px' : '0px',
            overflow: 'hidden',
            transition: 'opacity 0.36s ease, max-height 0.36s ease, padding 0.36s ease',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <nav>
            <a href="#" style={{ color: 'white', marginRight: 16, textDecoration: 'none' }}>About</a>
            <a href="#" style={{ color: 'white', marginRight: 16, textDecoration: 'none' }}>Services</a>
            <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Contact</a>
          </nav>
          <p style={{ marginTop: 10 }}>You can put any extra content here — links, search, etc.</p>
        </div> */}
      </GlassSurface>
    </div>,
    document.body
  );
}
