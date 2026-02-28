import React from 'react';

export default function StepTemplate({ title, children, onNext, onBack, nextLabel = 'Next', backLabel = 'Back', nextDisabled = false }) {
  return (
    <div className="step-container">
      <h2>{title}</h2>
      <div className="step-content">{children}</div>
      <div className="step-navigation">
        {onBack && <button onClick={onBack}>{backLabel}</button>}
        {onNext && (
          <button onClick={onNext} disabled={nextDisabled}>
            {nextLabel}
          </button>
        )}
      </div>
    </div>
  );
}
