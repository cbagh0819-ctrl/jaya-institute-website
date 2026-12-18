import React, { useEffect, useRef, useState } from 'react';

export function ReactiveCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const [cursorState, setCursorState] = useState({
    visible: false,
    hovering: false,
    pressed: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const interactiveSelector =
      'a, button, input, select, textarea, .gallery-card, .course-card, .online-card, .service-card, .filter-tab';

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Update local pointer coordinates for reactive button glow
      const btnTarget = e.target.closest('.btn, .filter-tab');
      if (btnTarget) {
        const rect = btnTarget.getBoundingClientRect();
        btnTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        btnTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }

      const isInteractive = Boolean(e.target.closest(interactiveSelector));
      setCursorState((prev) =>
        prev.visible && prev.hovering === isInteractive
          ? prev
          : { ...prev, visible: true, hovering: isInteractive }
      );
    };

    const onMouseDown = () => {
      setCursorState((prev) => ({ ...prev, pressed: true }));
    };

    const onMouseUp = () => {
      setCursorState((prev) => ({ ...prev, pressed: false }));
    };

    const onMouseLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false, hovering: false, pressed: false }));
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  if (!cursorState.visible) return null;

  return (
    <div className="reactive-cursor-layer" aria-hidden="true">
      <div ref={glowRef} className="cursor-ambient-glow" />
      <div
        ref={ringRef}
        className={`cursor-ring ${cursorState.hovering ? 'is-hovering' : ''} ${
          cursorState.pressed ? 'is-pressed' : ''
        }`}
      />
      <div
        ref={dotRef}
        className={`cursor-dot ${cursorState.hovering ? 'is-hovering' : ''} ${
          cursorState.pressed ? 'is-pressed' : ''
        }`}
      />
    </div>
  );
}
