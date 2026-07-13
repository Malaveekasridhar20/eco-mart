import React, { useState, useEffect } from 'react';
import './CountdownTimer.css';

/**
 * CountdownTimer
 * @param {number} totalSeconds - Total seconds to count down from
 * @param {'bar'|'circle'} variant - Display variant
 */
const CountdownTimer = ({ totalSeconds = 86400, variant = 'bar' }) => {
  const [remaining, setRemaining] = useState(totalSeconds);

  useEffect(() => { setRemaining(totalSeconds); }, [totalSeconds]);

  useEffect(() => {
    if (remaining <= 0) return;
    const timer = setInterval(() => setRemaining(prev => (prev <= 1 ? 0 : prev - 1)), 1000);
    return () => clearInterval(timer);
  }, [remaining]);

  const pad = (n) => String(n).padStart(2, '0');
  const d = Math.floor(remaining / 86400);
  const h = Math.floor((remaining % 86400) / 3600);
  const m = Math.floor((remaining % 3600) / 60);
  const s = Math.floor(remaining % 60);
  const units = [
    { label: 'Days',    value: d },
    { label: 'Hours',   value: h },
    { label: 'Minutes', value: m },
    { label: 'Seconds', value: s },
  ];

  if (variant === 'circle') {
    return (
      <div className="countdown-circle d-flex gap-3 flex-wrap" role="timer" aria-label="Countdown timer">
        {units.map(({ label, value }) => (
          <div key={label} className="countdown-circle-item text-center">
            <div className="countdown-bubble">
              <span className="countdown-number">{pad(value)}</span>
            </div>
            <span className="countdown-label-text">{label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="countdown-bar d-flex align-items-center gap-3 flex-wrap" role="timer" aria-label="Countdown timer">
      {units.map(({ label, value }, idx) => (
        <React.Fragment key={label}>
          <div className="countdown-unit text-center">
            <div className="countdown-label-small">{label}</div>
            <div className="countdown-value">{pad(value)}</div>
          </div>
          {idx < 3 && <span className="countdown-colon" aria-hidden="true">:</span>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default CountdownTimer;
