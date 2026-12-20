
import React, { useEffect, useRef } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const timer = setTimeout(() => onFinishRef.current(), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        backgroundColor: '#0f172a',
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter', sans-serif",
        textAlign: 'center',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 9999,
      }}
    >
      <div
        className="animate-spin"
        style={{
          width: 48,
          height: 48,
          border: '4px solid #334155',
          borderTopColor: '#2E2FCE',
          borderRadius: '50%',
          marginBottom: 24,
        }}
      />
      <h1
        style={{
          fontSize: '2.25rem',
          fontWeight: 900,
          color: '#ffffff',
          margin: '0 0 8px 0',
          letterSpacing: '-0.025em',
        }}
      >
        Code for <span style={{ color: '#2E2FCE' }}>Tomorrow</span>
      </h1>
      <p
        style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: '#94a3b8',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          margin: 0,
        }}
      >
        Warming up engines...
      </p>
    </div>
  );
};

export default SplashScreen;