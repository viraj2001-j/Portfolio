'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useMedia } from './useMedia';

const savesData = () => navigator.connection?.saveData === true;

/**
 * Muted looping video that only downloads when it is close to the screen,
 * plays while visible and pauses when it leaves.
 *  - mode "view": plays in view
 *  - mode "hover": plays while the parent [data-video-card] is hovered or focused
 *    (touch screens fall back to playing in view)
 * With reduced motion or data saver on, only the poster shows until the visitor presses play.
 */
export default function Video({ name, small = '', mode = 'view', toggle = false, className = '', label = '' }) {
  const ref = useRef(null);
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const canHover = useMedia('(hover: hover) and (pointer: fine)');
  const narrow = useMedia('(max-width: 760px)');
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  // null = follow the automatic behaviour; true / false = the visitor's own choice
  const [choice, setChoice] = useState(null);
  const [playing, setPlaying] = useState(false);

  const file = small && narrow ? small : name;
  const automatic = !reduced && !savesData() && (mode === 'view' || !canHover || hovered);
  const wanted = visible && (choice ?? automatic);
  const load = near && (choice === true || (!reduced && !savesData() && (mode === 'view' || !canHover || hovered)));

  useEffect(() => {
    const video = ref.current;
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' });
    const inView = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    nearby.observe(video);
    inView.observe(video);
    return () => {
      nearby.disconnect();
      inView.disconnect();
    };
  }, []);

  useEffect(() => {
    if (mode !== 'hover') return undefined;
    const card = ref.current.closest('[data-video-card]');
    if (!card) return undefined;
    const on = () => setHovered(true);
    const off = () => setHovered(false);
    card.addEventListener('pointerenter', on);
    card.addEventListener('pointerleave', off);
    card.addEventListener('focusin', on);
    card.addEventListener('focusout', off);
    return () => {
      card.removeEventListener('pointerenter', on);
      card.removeEventListener('pointerleave', off);
      card.removeEventListener('focusin', on);
      card.removeEventListener('focusout', off);
    };
  }, [mode]);

  // Attach (or swap) sources only when needed.
  const [loaded, setLoaded] = useState(null);
  if (load && loaded !== file) setLoaded(file);

  useEffect(() => {
    if (loaded) ref.current.load();
  }, [loaded]);

  useEffect(() => {
    const video = ref.current;
    video.muted = true;
    if (wanted && loaded) video.play().catch(() => {});
    else video.pause();
  }, [wanted, loaded]);

  return (
    <div className={`video ${className}`}>
      <video
        ref={ref}
        poster={`/media/video/${file}.webp`}
        muted
        loop
        playsInline
        preload="none"
        disableRemotePlayback
        tabIndex={-1}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {loaded && (
          <>
            <source src={`/media/video/${loaded}.webm`} type="video/webm" />
            <source src={`/media/video/${loaded}.mp4`} type="video/mp4" />
          </>
        )}
      </video>
      {toggle && (
        <button type="button" className="video-toggle" onClick={() => setChoice(!playing)} aria-label={playing ? 'Pause background video' : 'Play background video'}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </div>
  );
}
