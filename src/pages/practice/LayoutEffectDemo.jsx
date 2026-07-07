import { useState, useRef, useLayoutEffect, useEffect } from 'react';

export default function LayoutEffectDemo() {
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [showTooltip, setShowTooltip] = useState(false);
  const [useLayout, setUseLayout] = useState(true);
  
  const buttonRef = useRef(null);
  const tooltipRef = useRef(null);

  // Helper function to measure and position the tooltip
  const measureTooltip = () => {
    if (!showTooltip || !buttonRef.current || !tooltipRef.current) return;

    const buttonRect = buttonRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();

    const top = buttonRef.current.offsetTop - tooltipRect.height - 10;
    const left = buttonRef.current.offsetLeft + (buttonRect.width / 2) - (tooltipRect.width / 2);

    setTooltipPosition({ top, left });
    console.log(`Computed position: Top ${top}px, Left ${left}px using ${useLayout ? 'useLayoutEffect' : 'useEffect'}`);
  };

  // Run synchronously during layout phase if optimized is ON
  useLayoutEffect(() => {
    if (useLayout) {
      measureTooltip();
    }
  }, [showTooltip, useLayout]);

  // Run asynchronously after paint if optimized is OFF
  useEffect(() => {
    if (!useLayout) {
      measureTooltip();
    }
  }, [showTooltip, useLayout]);

  return (
    <div className="practice-container">
      <div className="practice-card" style={{ position: 'relative', overflow: 'visible' }}>
        <h2 className="practice-title">React: <code>useLayoutEffect</code> Demo</h2>
        <p className="practice-description">
          Measure layout bounds and apply DOM modifications synchronously <b>before</b> the browser
          paints the screen, preventing any visible visual flicker.
        </p>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '24px' }}>
          <button
            type="button"
            className="submit-button"
            style={{
              background: useLayout ? 'var(--accent)' : '#ef4444',
              color: '#fff',
            }}
            onClick={() => setUseLayout(!useLayout)}
          >
            {useLayout ? 'useLayoutEffect (ON - No Flicker)' : 'useEffect (OFF - Potential Flicker)'}
          </button>
        </div>

        {/* The relative container where button and tooltip live */}
        <div style={{ position: 'relative', display: 'inline-block', margin: '40px 0' }}>
          <button
            ref={buttonRef}
            type="button"
            className="counter"
            style={{ margin: 0 }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => {
              setShowTooltip(false);
              setTooltipPosition({ top: 0, left: 0 }); // Reset position
            }}
          >
            Hover Me for Tooltip
          </button>

          {showTooltip && (
            <div
              ref={tooltipRef}
              style={{
                position: 'absolute',
                top: `${tooltipPosition.top}px`,
                left: `${tooltipPosition.left}px`,
                background: 'var(--text-h)',
                color: 'var(--bg)',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '13px',
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
                zIndex: 10,
                boxShadow: 'var(--shadow)',
                // Transition the opacity, but jump-position immediately
                opacity: tooltipPosition.top === 0 ? 0 : 1, 
              }}
            >
              🚀 Dynamic Tooltip
            </div>
          )}
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text)', lineHeight: '1.5' }}>
          💡 <b>The difference:</b> With <code>useEffect</code>, the browser renders the initial layout state (at <code>(0,0)</code> or hidden) and paints it, then triggers the effect and repaints the corrected position. This can cause a brief visual flicker on slow devices. With <code>useLayoutEffect</code>, the bounds are read and corrected before painting.
        </p>
      </div>
    </div>
  );
}
