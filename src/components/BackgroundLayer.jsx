import React, { useEffect, useRef } from 'react';
import MatrixBackground from './MatrixBackground';

const BackgroundLayer = ({ settings, mediaSrc, onMediaError }) => {
  const videoRef = useRef(null);
  const {
    bgType = 'color',
    bgColor = '#03050a',
    bgGradient = '',
    matrixColor = '#00f3ff',
    showMatrix = true,
    matrixOpacity = 14,
    overlayOpacity = 25,
    blur = 0,
    videoMuted = true,
  } = settings;

  const hasMedia = (bgType === 'image' || bgType === 'video') && Boolean(mediaSrc);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || bgType !== 'video' || !mediaSrc) return;
    vid.muted = Boolean(videoMuted);
    vid.defaultMuted = Boolean(videoMuted);
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        vid.muted = true;
        vid.play().catch(() => {});
      });
    }
  }, [bgType, mediaSrc, videoMuted]);

  return (
    <div
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: bgColor,
        backgroundImage: bgType === 'color' && bgGradient ? bgGradient : undefined,
      }}
    >
      {bgType === 'image' && mediaSrc && (
        <img
          key={mediaSrc}
          src={mediaSrc}
          alt=""
          onError={() => onMediaError && onMediaError('Background image failed to load. Check the URL or file format.')}
          style={{
            filter: blur > 0 ? `blur(${blur}px)` : undefined,
            transform: blur > 0 ? 'scale(1.06)' : undefined,
          }}
          className="fixed inset-0 z-[1] w-screen h-screen object-cover transition-all duration-300"
        />
      )}

      {bgType === 'video' && mediaSrc && (
        <video
          ref={videoRef}
          key={mediaSrc}
          src={mediaSrc}
          autoPlay
          loop
          muted={videoMuted}
          playsInline
          preload="auto"
          onError={() => onMediaError && onMediaError('Background video failed to load. Use a direct .mp4/.webm URL or uploaded video file.')}
          style={{
            filter: blur > 0 ? `blur(${blur}px)` : undefined,
            transform: blur > 0 ? 'scale(1.06)' : undefined,
          }}
          className="fixed inset-0 z-[1] w-screen h-screen object-cover transition-all duration-300"
        />
      )}

      {!hasMedia && !bgGradient && (
        <div
          className="fixed inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(0,243,255,0.08), transparent 55%), radial-gradient(ellipse at bottom right, rgba(255,0,255,0.06), transparent 50%)',
          }}
        />
      )}

      {hasMedia && (
        <div
          className="fixed inset-0 z-[2] transition-opacity duration-200"
          style={{ backgroundColor: `rgba(3, 5, 10, ${overlayOpacity / 100})` }}
        />
      )}

      {showMatrix && (
        <MatrixBackground
          color={matrixColor}
          opacity={Math.max(0, Math.min(1, matrixOpacity / 100))}
        />
      )}
    </div>
  );
};

export default BackgroundLayer;
