import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
  Easing,
  Img,
  staticFile,
} from 'remotion';

export const YazPromo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Entrance spring for the hoodie
  const entrance = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  // Background glow pulse
  const pulse = Math.sin(frame / 15) * 0.1 + 0.9;

  // Text reveal animations
  const textReveal = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12 },
  });

  const taglineReveal = interpolate(frame, [40, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle floating motion
  const floatY = Math.sin(frame / 20) * 15;
  const floatRotate = Math.sin(frame / 30) * 2;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C' }}>
      {/* 1. Background Atmosphere */}
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 50% 45%, #1a1a20 0%, #0A0A0C 70%)',
          opacity: pulse,
        }}
      />

      {/* 2. Background Typography (IMPERIAL) */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: 320,
          fontWeight: 900,
          fontFamily: 'Cinzel, serif',
          color: 'rgba(255, 255, 255, 0.03)',
          letterSpacing: 20,
          whiteSpace: 'nowrap',
          zIndex: 1,
        }}
      >
        YAZ
      </div>

      {/* 3. Main Product (Cream Hoodie) */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100%',
          zIndex: 2,
          transform: `scale(${entrance}) translateY(${floatY}px) rotate(${floatRotate}deg)`,
        }}
      >
        <Img
          src={staticFile('REFERENCES/Imperial Cream.webp')}
          style={{
            height: '70%',
            filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8))',
          }}
        />
      </div>

      {/* 4. Foreground UI / Branding */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          width: '100%',
          textAlign: 'center',
          zIndex: 3,
          fontFamily: 'Cinzel, serif',
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: 8,
            color: '#F2EFE9',
            opacity: textReveal,
            transform: `translateY(${interpolate(textReveal, [0, 1], [30, 0])}px)`,
            background: 'linear-gradient(180deg, #FFFFFF 0%, #CFA353 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          IMPERIAL COMFORT
        </div>
        <div
          style={{
            fontSize: 18,
            letterSpacing: 4,
            color: '#CFA353',
            marginTop: 10,
            opacity: taglineReveal,
            transform: `translateY(${interpolate(taglineReveal, [0, 1], [15, 0])}px)`,
          }}
        >
          500GSM LUXURY HEAVYWEIGHT
        </div>
      </div>

      {/* 5. Edge Flare Sweep */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 300,
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(207, 163, 83, 0.1), transparent)',
          transform: `translateX(${interpolate(frame, [0, 90], [-400, width + 400])}px) skewX(-20deg)`,
          zIndex: 4,
        }}
      />
    </AbsoluteFill>
  );
};
